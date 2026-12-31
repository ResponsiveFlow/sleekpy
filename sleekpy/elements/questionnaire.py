from collections.abc import Sequence
from dataclasses import dataclass
from typing import Any, NotRequired, Self, TypedDict

from ..events import GenericEventArguments, Handler, ValueChangeEventArguments, handle_event
from .mixins.disableable_element import DisableableElement
from .mixins.value_element import ValueElement


class Question(TypedDict):
    """A question of ``ui.questionnaire``."""
    name: str
    title: str
    description: NotRequired[str]
    options: NotRequired[list | dict]
    input: NotRequired[str]
    multiple: NotRequired[bool]
    required: NotRequired[bool]


@dataclass
class _Question:
    """The parts of a question which are needed to convert answers."""
    name: str
    values: list
    has_input: bool
    multiple: bool
    required: bool

    def split(self, answer: Any) -> tuple[list[int], str]:
        """Split an answer into the indices of the chosen options and the own text."""
        indices: set[int] = set()
        text = ''
        for item in answer if self.multiple and isinstance(answer, list) else [answer]:
            if item is None:
                continue
            if item in self.values:
                indices.add(self.values.index(item))
            elif self.has_input and isinstance(item, str) and item.strip():
                text = item
        return sorted(indices), text

    def join(self, indices: list[int], text: str) -> Any:
        """Build the answer from the indices of the chosen options and the own text (``None`` if unanswered)."""
        if not self.values:
            return text or None
        chosen = [self.values[i] for i in indices]
        if text and text not in chosen:
            chosen.append(text)
        if self.multiple:
            return chosen or None
        return chosen[0] if chosen else None

    def accepts(self, answer: Any) -> bool:
        """Whether nothing of the answer gets lost."""
        if answer is None:
            return True
        items = answer if self.multiple and isinstance(answer, list) else [answer]
        texts = [item for item in items if item not in self.values]
        return not texts or (self.has_input and len(texts) == 1 and isinstance(texts[0], str))


class Questionnaire(ValueElement[dict[str, Any]], DisableableElement, component='questionnaire.js'):
    VALUE_PROP: str = 'value'
    LOOPBACK = False

    def __init__(self,
                 questions: Sequence[Question], *,
                 value: dict[str, Any] | None = None,
                 shortcuts: bool = False,
                 on_change: Handler[ValueChangeEventArguments[dict[str, Any]]] | None = None,
                 on_submit: Handler[ValueChangeEventArguments[dict[str, Any]]] | None = None,
                 ) -> None:
        """Questionnaire

        A form which asks one question at a time, with progress, single choice, multiple choice and free text answers.
        It has the look and behavior of the `shadcn questionnaire <https://ui.shadcn.com/docs/components/base/questionnaire>`_.

        Each question is a dictionary with the following keys:

        - "name": unique key of the answer (required)
        - "title": the question (required)
        - "description": further explanation
        - "options": a list ['value1', ...] or dictionary ``{'value1': 'label1', ...}``;
          instead of a label, a dictionary ``{'label': ..., 'description': ...}`` can be given
        - "input": label of a free text field, which is the answer or an alternative to the options
        - "multiple": whether several options can be chosen (default: ``False``)
        - "required": whether the question must be answered (default: ``False``, which adds a "Skip" button)

        The value is a dictionary mapping names to answers:
        the value of the chosen option (or the entered text) for single choice,
        a list of the chosen values (and the entered text as last item) for multiple choice,
        and a string for a question without options.
        Unanswered and skipped questions are absent.

        The labels are English and can be changed with the props "previous-label", "skip-label", "next-label",
        "submit-label", "error-message" and "progress-label" (containing "{current}" and "{total}").

        :param questions: list of questions
        :param value: answers to start with, e.g. to resume an earlier session (default: none)
        :param shortcuts: whether to show number keys which choose the options (default: ``False``)
        :param on_change: callback to execute when an answer changes
        :param on_submit: callback to execute when the user submits, with the answers as ``value``
            and the previously submitted answers as ``previous_value``
        """
        self._questions: list[_Question] = []
        props: list[dict[str, Any]] = []
        for question in questions:
            parsed, prop = self._parse_question(question)
            if any(other.name == parsed.name for other in self._questions):
                raise ValueError(f'Duplicate question name: {parsed.name!r}')
            self._questions.append(parsed)
            props.append(prop)
        if not self._questions:
            raise ValueError('At least one question is required.')
        self._submitted: dict[str, Any] = {}
        self._check_answers(value or {})
        super().__init__(value=self._to_valid_value(value), on_value_change=on_change)
        self._props['questions'] = props
        self._props['shortcuts'] = shortcuts
        if on_submit:
            self.on_submit(on_submit)

    def on_submit(self, callback: Handler[ValueChangeEventArguments[dict[str, Any]]]) -> Self:
        """Add a callback to be invoked when the user submits the answers."""
        def handle_submit(_: GenericEventArguments) -> None:
            answers = self._to_valid_value(self.value)
            if any(question.required and question.name not in answers for question in self._questions):
                return
            previous, self._submitted = self._submitted, answers
            handle_event(callback, ValueChangeEventArguments(sender=self, client=self.client,
                                                             value=answers, previous_value=previous))
        self.on('submit', handle_submit, [])
        return self

    @staticmethod
    def _parse_question(question: Question) -> tuple[_Question, dict[str, Any]]:
        if unknown := set(question) - set(Question.__annotations__):
            raise ValueError(f'Unknown keys in question: {", ".join(sorted(unknown))}')
        name = question.get('name')
        if not isinstance(name, str) or not name:
            raise ValueError(f'Every question needs a "name": {question}')
        if not question.get('title'):
            raise ValueError(f'The question {name!r} needs a "title".')
        options = question.get('options') or []
        input_label = question.get('input')
        multiple = question.get('multiple', False)
        required = question.get('required', False)
        if not options and not input_label:
            raise ValueError(f'The question {name!r} needs "options" or "input".')
        if multiple and not options:
            raise ValueError(f'The question {name!r} needs "options" to allow "multiple" answers.')
        values = list(options)
        labels = list(options.values()) if isinstance(options, dict) else values
        option_props = []
        for label in labels:
            if isinstance(label, dict):
                if 'label' not in label or set(label) - {'label', 'description'}:
                    raise ValueError(f'An option of {name!r} needs a "label" and optionally a "description": {label}')
                option_props.append({'label': str(label['label']), 'description': label.get('description')})
            else:
                option_props.append({'label': str(label)})
        prop = {
            'name': name,
            'title': question['title'],
            'description': question.get('description'),
            'options': option_props,
            'input': input_label,
            'multiple': multiple,
            'required': required,
        }
        return _Question(name, values, bool(input_label), multiple, required), prop

    def _check_answers(self, answers: dict[str, Any]) -> None:
        questions = {question.name: question for question in self._questions}
        for name, answer in answers.items():
            if name not in questions or not questions[name].accepts(answer):
                raise ValueError(f'Invalid answer: {name!r}: {answer!r}')

    def _to_valid_value(self, value: Any) -> dict[str, Any]:
        if not isinstance(value, dict):
            return {}
        answers = {q.name: q.join(*q.split(value.get(q.name))) for q in self._questions}
        return {name: answer for name, answer in answers.items() if answer is not None}

    def _value_to_model_value(self, value: Any) -> dict[str, Any]:
        model = {}
        for question in self._questions:
            if value and question.name in value:
                indices, text = question.split(value[question.name])
                model[question.name] = {'choices': indices, 'text': text}
        return model

    def _event_args_to_value(self, e: GenericEventArguments) -> dict[str, Any]:
        """Convert the model value sent by the client, dropping everything which doesn't fit the questions."""
        model = e.args if isinstance(e.args, dict) else {}
        answers: dict[str, Any] = {}
        for question in self._questions:
            entry = model.get(question.name)
            if not isinstance(entry, dict):
                continue
            choices = entry.get('choices')
            indices = sorted({i for i in choices if isinstance(i, int) and 0 <= i < len(question.values)}) \
                if isinstance(choices, list) else []
            text = entry.get('text')
            if not question.has_input or not isinstance(text, str) or not text.strip():
                text = ''
            answer = question.join(indices if question.multiple else indices[:1], text)
            if answer is not None:
                answers[question.name] = answer
        return answers

    def _handle_value_change(self, value: Any) -> None:
        if len(self._previous_values) > 1:  # set by a change handler, so the client doesn't know the value yet
            self._send_update_on_value_change = True
        super()._handle_value_change(value)

    def _render_markdown(self) -> str:
        lines = []
        for question, prop in zip(self._questions, self._props['questions'], strict=True):
            indices, text = question.split(self.value.get(question.name))
            answer = ', '.join([*(prop['options'][i]['label'] for i in indices), *([text] if text else [])])
            lines.append(f'{prop["title"]}: {answer}' if answer else prop['title'])
        return '\n'.join(lines)

    def _displayed_contents(self, *, only_visible: bool) -> list:
        contents = super()._displayed_contents(only_visible=only_visible)
        for question in self._props.get('questions', []):
            contents += [question['title'], question['description'], question['input']]
            contents += [text for option in question['options']
                         for text in (option['label'], option.get('description'))]
        return contents
