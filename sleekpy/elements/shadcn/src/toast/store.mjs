// State shared by all toasts: each one is an element of its own, but the toasts at one position form a stack.
import { reactive } from "vue";

export const page = reactive({ hidden: document.hidden });
document.addEventListener("visibilitychange", () => (page.hidden = document.hidden));

const stacks = {};
const hasVisibleFocus = (viewport, element) => viewport.contains(element) && element.matches(":focus-visible");

export function getStack(position) {
  return (stacks[position] ??= createStack(position));
}

function createStack(position) {
  const viewport = document.createElement("div");
  viewport.dataset.slot = "toast-viewport";
  viewport.dataset.position = position;
  viewport.setAttribute("role", "region");
  viewport.setAttribute("aria-label", `Notifications ${position.replace("-", " ")}`);
  const stack = reactive({
    viewport,
    items: [], // newest first
    hovered: false,
    focused: false,
    update() {
      // there is no "pointerleave" or "focusout" if the toast disappears
      stack.hovered &&= viewport.matches(":hover");
      stack.focused &&= hasVisibleFocus(viewport, document.activeElement);
    },
  });
  viewport.addEventListener("pointerenter", () => (stack.hovered = true));
  viewport.addEventListener("pointerleave", () => (stack.hovered = false));
  viewport.addEventListener("focusin", (event) => {
    event.stopPropagation(); // otherwise an open dialog takes the focus back
    stack.focused = hasVisibleFocus(viewport, event.target); // not after a click with the mouse
  });
  viewport.addEventListener("focusout", (event) => (stack.focused &&= viewport.contains(event.relatedTarget)));
  document.body.append(viewport);
  return stack;
}
