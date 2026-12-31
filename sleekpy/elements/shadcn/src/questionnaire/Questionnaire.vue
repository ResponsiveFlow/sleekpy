<script setup>
// The look of shadcn's questionnaire (MIT) in the style "nova"; its behavior is reimplemented here,
// because shadcn takes it from a React package.
import { computed, nextTick, ref, useId } from "vue";
import Button from "../button/Button.vue";

const props = defineProps({
  questions: { type: Array, default: () => [] },
  modelValue: { type: Object, default: () => ({}) },
  shortcuts: Boolean,
  disable: Boolean,
  previousLabel: { type: String, default: "Previous" },
  skipLabel: { type: String, default: "Skip" },
  nextLabel: { type: String, default: "Next" },
  submitLabel: { type: String, default: "Submit" },
  progressLabel: { type: String, default: "Question {current} of {total}" },
  errorMessage: { type: String, default: "Please answer this question." },

  // props without effect, declared to keep them out of the DOM
  loopback: Boolean,
});
const emit = defineEmits(["update:modelValue", "submit"]);

const uid = useId();
const item = ref(null);
const step = ref(0);
const invalid = ref(false);

const index = computed(() => Math.max(0, Math.min(step.value, props.questions.length - 1)));
const question = computed(() => props.questions[index.value]);
const isLast = computed(() => index.value === props.questions.length - 1);
const answer = computed(() => props.modelValue?.[question.value?.name] ?? { choices: [], text: "" });
const progress = computed(() =>
  props.progressLabel.replace("{current}", index.value + 1).replace("{total}", props.questions.length),
);
const showError = computed(() => invalid.value && !isAnswered(question.value));
const describedBy = computed(
  () =>
    [question.value.description && `${uid}-description`, showError.value && `${uid}-error`].filter(Boolean).join(" ") ||
    undefined,
);

function isAnswered(q) {
  const value = props.modelValue?.[q.name];
  return !!value && (value.choices.length > 0 || value.text.trim() !== "");
}

function setAnswer(choices, text) {
  const model = { ...props.modelValue, [question.value.name]: { choices, text } };
  if (!choices.length && !text) delete model[question.value.name];
  emit("update:modelValue", model);
}

function choose(i) {
  if (props.disable) return;
  if (!question.value.multiple) return setAnswer([i], "");
  const { choices, text } = answer.value;
  setAnswer(choices.includes(i) ? choices.filter((other) => other !== i) : [...choices, i].sort((a, b) => a - b), text);
}

function write(text) {
  setAnswer(question.value.multiple || !text ? answer.value.choices : [], text);
}

async function show(i) {
  step.value = i;
  await nextTick();
  item.value?.focus();
}

async function fail(i) {
  step.value = i;
  invalid.value = true;
  await nextTick();
  item.value?.querySelector("input")?.focus();
}

function goTo(i) {
  invalid.value = false;
  show(i);
}

function submit(skipped) {
  const missing = props.questions.findIndex((q) => q.required && q.name !== skipped && !isAnswered(q));
  if (missing > -1) return fail(missing);
  invalid.value = false;
  emit("submit");
}

function next() {
  if (props.disable) return;
  if (question.value.required && !isAnswered(question.value)) return fail(index.value);
  if (isLast.value) submit();
  else goTo(index.value + 1);
}

function skip() {
  const { name } = question.value;
  setAnswer([], "");
  if (isLast.value) submit(name);
  else goTo(index.value + 1);
}

function onKeydown(event) {
  if (!props.shortcuts || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  if (event.target.matches('input:not([type="radio"], [type="checkbox"])')) return;
  if (!/^[1-9]$/.test(event.key)) return;
  const i = Number(event.key) - 1;
  if (i >= question.value.options.length) return;
  event.preventDefault();
  event.stopPropagation();
  choose(i);
  item.value.querySelectorAll("input")[i].focus();
}

const INDICATOR =
  "sk:pointer-events-none sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:border " +
  "sk:transition-colors";
</script>

<template>
  <div data-slot="questionnaire" class="sk:w-full sk:min-w-0">
    <!-- the native submit event must not reach the listener of the "submit" event -->
    <form
      v-if="question"
      data-slot="questionnaire-form"
      class="sk:flex sk:flex-col sk:gap-4"
      novalidate
      @submit.stop.prevent="next"
      @keydown="onKeydown"
    >
      <div
        data-slot="questionnaire-progress"
        role="progressbar"
        aria-valuemin="1"
        :aria-valuemax="questions.length"
        :aria-valuenow="index + 1"
        :aria-valuetext="progress"
        :aria-label="progress"
        class="sk:w-fit sk:text-xs sk:font-medium sk:text-muted-foreground sk:tabular-nums"
      >
        {{ progress }}
      </div>

      <fieldset
        :key="question.name"
        ref="item"
        data-slot="questionnaire-item"
        tabindex="-1"
        :aria-invalid="showError || undefined"
        :aria-describedby="describedBy"
      >
        <legend
          data-slot="questionnaire-title"
          :class="['sk:text-base sk:leading-snug sk:font-medium sk:text-pretty', question.description ? 'sk:mb-1' : 'sk:mb-4']"
        >
          {{ question.title }}
        </legend>
        <p
          v-if="question.description"
          :id="`${uid}-description`"
          data-slot="questionnaire-description"
          class="sk:mb-4 sk:text-sm sk:text-pretty sk:text-muted-foreground"
        >
          {{ question.description }}
        </p>
        <div data-slot="questionnaire-choices" class="sk:grid sk:min-w-0 sk:grid-cols-[minmax(0,1fr)] sk:gap-2">
          <label
            v-for="(option, i) in question.options"
            :key="i"
            data-slot="questionnaire-choice"
            :class="[
              'sk:relative sk:flex sk:min-h-11 sk:min-w-0 sk:items-start sk:gap-2.5 sk:rounded-lg sk:border',
              'sk:px-3 sk:py-2.5 sk:text-sm sk:text-start sk:transition-colors sk:select-none',
              'sk:has-[>input:focus-visible]:ring-3 sk:has-[>input:focus-visible]:ring-ring/50',
              showError
                ? 'sk:border-destructive'
                : [
                    'sk:has-[>input:focus-visible]:border-ring',
                    answer.choices.includes(i) ? 'sk:border-primary/40' : 'sk:border-input',
                  ],
              answer.choices.includes(i) ? 'sk:bg-muted' : ['sk:dark:bg-input/20', !disable && 'sk:hover:bg-muted/50'],
              disable ? 'sk:cursor-not-allowed sk:opacity-50' : 'sk:cursor-pointer',
            ]"
          >
            <!-- Quasar sets the opacity of [disabled] with !important -->
            <input
              :type="question.multiple ? 'checkbox' : 'radio'"
              :name="`${uid}-${index}`"
              :checked="answer.choices.includes(i)"
              :disabled="disable"
              :aria-invalid="showError || undefined"
              :aria-keyshortcuts="shortcuts && i < 9 ? i + 1 : undefined"
              class="sk:sr-only sk:opacity-0!"
              @change="choose(i)"
            />
            <span
              data-slot="questionnaire-choice-indicator"
              aria-hidden="true"
              :class="[
                INDICATOR,
                option.description ? 'sk:translate-y-0.5' : 'sk:translate-y-px',
                question.multiple ? 'sk:rounded-[4px]' : 'sk:rounded-full',
                answer.choices.includes(i)
                  ? 'sk:border-primary sk:bg-primary sk:text-primary-foreground'
                  : 'sk:border-input sk:dark:bg-input/30',
              ]"
            >
              <template v-if="answer.choices.includes(i)">
                <svg
                  v-if="question.multiple"
                  class="sk:size-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span v-else class="sk:size-2 sk:rounded-full sk:bg-current" />
              </template>
            </span>
            <span class="sk:flex sk:min-w-0 sk:flex-1 sk:flex-col sk:gap-0.5 sk:leading-snug sk:wrap-anywhere">
              <span class="sk:font-medium">{{ option.label }}</span>
              <span v-if="option.description" class="sk:text-muted-foreground">{{ option.description }}</span>
            </span>
            <kbd
              v-if="shortcuts && i < 9"
              data-slot="questionnaire-choice-shortcut"
              aria-hidden="true"
              class="sk:pointer-events-none sk:flex sk:size-5 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-md sk:border sk:border-input sk:bg-background sk:font-mono sk:text-[0.625rem] sk:leading-none sk:font-medium sk:text-muted-foreground"
              >{{ i + 1 }}</kbd
            >
          </label>
          <input
            v-if="question.input"
            data-slot="questionnaire-input"
            type="text"
            :value="answer.text"
            :disabled="disable"
            :aria-label="question.input"
            :placeholder="question.input"
            :aria-invalid="showError || undefined"
            :aria-describedby="showError ? `${uid}-error` : undefined"
            :class="[
              'sk:min-h-8 sk:w-full sk:min-w-0 sk:rounded-lg sk:border sk:px-2.5 sk:py-1 sk:text-base sk:md:text-sm',
              'sk:max-sm:min-h-11 sk:outline-none sk:transition-[color,box-shadow] sk:dark:bg-input/30',
              'sk:placeholder:text-muted-foreground sk:focus-visible:ring-3',
              'sk:disabled:cursor-not-allowed sk:disabled:opacity-50!',
              showError
                ? 'sk:border-destructive sk:focus-visible:ring-destructive/20'
                : 'sk:border-input sk:focus-visible:border-ring sk:focus-visible:ring-ring/50',
            ]"
            @input="write($event.target.value)"
          />
        </div>
        <p
          v-if="showError"
          :id="`${uid}-error`"
          data-slot="questionnaire-error"
          role="alert"
          class="sk:mt-2 sk:text-sm sk:text-destructive"
        >
          {{ errorMessage }}
        </p>
      </fieldset>

      <div
        data-slot="questionnaire-actions"
        class="sk:grid sk:w-full sk:grid-cols-[minmax(0,1fr)_auto_auto] sk:items-center sk:gap-2"
      >
        <Button
          v-if="index > 0"
          variant="outline"
          :label="previousLabel"
          :disable="disable"
          class="sk:col-start-1 sk:row-start-1 sk:justify-self-start sk:max-sm:min-h-11"
          @click="goTo(index - 1)"
        />
        <Button
          v-if="!question.required"
          variant="outline"
          :label="skipLabel"
          :disable="disable"
          class="sk:col-start-2 sk:row-start-1 sk:max-sm:min-h-11"
          @click="skip"
        />
        <Button
          :key="isLast ? 'submit' : 'next'"
          type="submit"
          color="primary"
          :label="isLast ? submitLabel : nextLabel"
          :disable="disable"
          class="sk:col-start-3 sk:row-start-1 sk:max-sm:min-h-11"
        />
      </div>
    </form>
    <slot />
  </div>
</template>
