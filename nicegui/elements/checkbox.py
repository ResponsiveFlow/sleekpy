from ..defaults import DEFAULT_PROPS, resolve_defaults
from ..events import Handler, ValueChangeEventArguments
from .mixins.disableable_element import DisableableElement
from .mixins.text_element import TextElement
from .mixins.value_element import ValueElement


class Checkbox(TextElement, ValueElement[bool | None], DisableableElement, component='checkbox.js'):

    @resolve_defaults
    def __init__(self,
                 text: str = '', *,
                 value: bool | None = DEFAULT_PROPS['model-value'] | False,
                 on_change: Handler[ValueChangeEventArguments[bool | None]] | None = None) -> None:
        """Checkbox

        This element is based on the `shadcn-vue checkbox <https://www.shadcn-vue.com/docs/components/checkbox>`_
        and supports the props of Quasar's QCheckbox.

        :param text: the label to display next to the checkbox
        :param value: whether it should be checked initially (default: ``False``)
        :param on_change: callback to execute when value changes
        """
        super().__init__(text=text, value=value, on_value_change=on_change)

    def _render_markdown(self) -> str:
        return f'- [{"x" if self.value else " "}] {self._text or ""}'
