from typing import Any

from ..defaults import DEFAULT_PROP, resolve_defaults
from ..events import GenericEventArguments, Handler, ValueChangeEventArguments
from .button import Button as button
from .menu import Menu as menu
from .mixins.disableable_element import DisableableElement
from .mixins.label_element import LabelElement
from .mixins.value_element import ValueElement
from .time import Time as time


class TimeInput(LabelElement, ValueElement[str], DisableableElement, component='input.js'):
    VALUE_PROP: str = 'value'
    LOOPBACK = False

    @resolve_defaults
    def __init__(self,
                 label: str | None = DEFAULT_PROP | None, *,
                 placeholder: str | None = DEFAULT_PROP | None,
                 value: str = DEFAULT_PROP | '',
                 on_change: Handler[ValueChangeEventArguments[str]] | None = None,
                 ) -> None:
        """Time Input

        This element is a text input like `ui.input </documentation/input>`_ with a button which opens a time picker.
        The picker is a `ui.time </documentation/time>`_ element in a menu.
        They are available as the attributes ``button``, ``menu`` and ``picker``.

        *Added in version 3.3.0*

        :param label: displayed label for the time input
        :param placeholder: text to show if no time is selected
        :param value: the current time value
        :param on_change: callback to execute when the value changes
        """
        super().__init__(label=label, value=value, on_value_change=on_change)
        self._props['for'] = self.html_id
        self._props.set_optional('placeholder', placeholder)

        with self.add_slot('append'):
            with button(icon='schedule', color=None) as self.button:
                self.button.props('flat dense size=sm aria-label="Open time picker"')
                with menu().props('anchor="bottom right" self="top right"') as self.menu:
                    self.picker = time()

        self.button.bind_enabled_from(self, 'enabled')
        self.picker.bind_value(self, forward=lambda v: v or '')

    def _handle_value_change(self, value: Any) -> None:
        super()._handle_value_change(value)
        if self._send_update_on_value_change:
            self.run_method('updateValue')

    def _event_args_to_value(self, e: GenericEventArguments) -> str:
        return e.args or ''

    def _displayed_contents(self, *, only_visible: bool) -> list:
        return [*super()._displayed_contents(only_visible=only_visible), self._props.get(self.VALUE_PROP)]
