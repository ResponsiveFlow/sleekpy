from ..defaults import DEFAULT_PROP, DEFAULT_PROPS, resolve_defaults
from ..events import Handler, ValueChangeEventArguments
from .mixins.disableable_element import DisableableElement
from .mixins.text_element import TextElement
from .mixins.validation_element import ValidationElement


class Switch(TextElement, ValidationElement[bool | None], DisableableElement, component='toggle_switch.js'):

    @resolve_defaults
    def __init__(self,
                 text: str = '', *,
                 value: bool | None = DEFAULT_PROPS['model-value'] | False,
                 on_change: Handler[ValueChangeEventArguments[bool | None]] | None = None,
                 required: bool | str = DEFAULT_PROP | False,
                 ) -> None:
        """Switch

        This element is based on the `shadcn-vue switch <https://www.shadcn-vue.com/docs/components/switch>`_
        and supports the props of Quasar's QToggle.

        :param text: the label to display next to the switch
        :param value: whether it should be active initially (default: ``False``)
        :param on_change: callback which is invoked when state is changed by the user
        :param required: whether the switch must be on, or the error message to show if it is not (default: ``False``)
        """
        super().__init__(text=text, value=value, on_value_change=on_change, validation=None, required=required)

    def _render_markdown(self) -> str:
        return f'- [{"x" if self.value else " "}] {self._text or ""}'
