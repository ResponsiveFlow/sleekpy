import re
from typing import Any, Self

from ..defaults import DEFAULT_PROP, resolve_defaults
from ..events import GenericEventArguments, Handler, ValueChangeEventArguments, handle_event
from .mixins.disableable_element import DisableableElement
from .mixins.label_element import LabelElement
from .mixins.validation_element import ValidationDict, ValidationElement, ValidationFunction

_PATTERNS = {'digits': '[0-9]', 'alphanumeric': '[0-9A-Za-z]'}


class InputOtp(LabelElement, ValidationElement[str], DisableableElement, component='input_otp.js'):
    VALUE_PROP: str = 'value'
    LOOPBACK = False

    @resolve_defaults
    def __init__(self,
                 length: int = 6, *,
                 label: str | None = DEFAULT_PROP | None,
                 value: str = DEFAULT_PROP | '',
                 groups: list[int] | None = None,
                 pattern: str = 'digits',
                 on_change: Handler[ValueChangeEventArguments[str]] | None = None,
                 on_complete: Handler[ValueChangeEventArguments[str]] | None = None,
                 validation: ValidationFunction[str] | ValidationDict[str] | None = None,
                 required: bool | str = DEFAULT_PROP | False,
                 ) -> None:
        """One-Time Password Input

        An input for one-time codes with one slot per character.
        It has the look of the `shadcn input OTP <https://ui.shadcn.com/docs/components/base/input-otp>`_.

        The slots are drawn around a single native ``input`` element,
        so that pasting, autofill of codes received by SMS and screen readers work.
        Characters which don't match the pattern are dropped, also when the value is set from Python.

        :param length: the number of characters of the code (default: 6)
        :param label: displayed label
        :param value: the current value (default: "")
        :param groups: sizes of the groups of slots, which are divided by a separator, e.g. ``[3, 3]``
            (default: one group); their sum must be ``length``
        :param pattern: "digits" (default), "alphanumeric" or a regular expression matching one allowed character,
            which has to be valid in Python and in JavaScript
        :param on_change: callback to execute when the value changes
        :param on_complete: callback to execute when the user has entered all characters
        :param validation: dictionary of validation rules or a callable that returns an optional error message
            (default: None for no validation)
        :param required: whether a value is required, or the error message to show if it is missing (default: ``False``)
        """
        if length < 1:
            raise ValueError('The length must be at least 1.')
        if groups is not None and (sum(groups) != length or any(size < 1 for size in groups)):
            raise ValueError(f'The groups {groups} must be positive and add up to the length {length}.')
        self._length = length
        regex = _PATTERNS.get(pattern, pattern)
        self._regex = re.compile(regex)
        super().__init__(label=label, value=self._to_valid_value(value),
                         on_value_change=on_change, validation=validation, required=required)
        self._props['length'] = length
        self._props['groups'] = groups or [length]
        self._props['pattern'] = regex
        self._props['inputmode'] = 'numeric' if pattern == 'digits' else 'text'
        if on_complete:
            self.on_complete(on_complete)

    @property
    def length(self) -> int:
        """The number of characters of the code."""
        return self._length

    def on_complete(self, callback: Handler[ValueChangeEventArguments[str]]) -> Self:
        """Add a callback to be invoked when the user has entered all characters."""
        def handle_complete(e: GenericEventArguments) -> None:
            handle_event(callback, ValueChangeEventArguments(sender=self, client=self.client,
                                                             value=self._to_valid_value(e.args['value']),
                                                             previous_value=e.args['previous']))
        self.on('complete', handle_complete)
        return self

    def _to_valid_value(self, value: Any) -> str:
        return ''.join(c for c in str(value or '') if self._regex.fullmatch(c))[:self._length]

    def _handle_value_change(self, value: Any) -> None:
        if len(self._previous_values) > 1:  # set by a change handler, so the client doesn't know the value yet
            self._send_update_on_value_change = True
        super()._handle_value_change(value)
        if self._send_update_on_value_change:
            self.run_method('updateValue')

    def _event_args_to_value(self, e: GenericEventArguments) -> str:
        return self._to_valid_value(e.args)

    def _render_markdown(self) -> str:
        return f'{self.label}: {self.value}' if self.label else self.value

    def _displayed_contents(self, *, only_visible: bool) -> list:
        return [*super()._displayed_contents(only_visible=only_visible), self._props.get(self.VALUE_PROP)]
