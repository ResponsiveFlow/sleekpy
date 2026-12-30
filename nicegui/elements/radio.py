from collections.abc import Awaitable
from typing import Any

from ..defaults import DEFAULT_PROP, DEFAULT_PROPS, resolve_defaults
from ..events import GenericEventArguments, Handler, ValueChangeEventArguments
from .choice_element import ChoiceElement
from .mixins.disableable_element import DisableableElement
from .mixins.validation_element import ValidationElement


class Radio(ValidationElement[Any], ChoiceElement, DisableableElement, component='radio.js'):

    @resolve_defaults
    def __init__(self,
                 options: list | dict, *,
                 value: Any = DEFAULT_PROPS['model-value'] | None,
                 on_change: Handler[ValueChangeEventArguments[Any]] | None = None,
                 required: bool | str = DEFAULT_PROP | False,
                 ) -> None:
        """Radio Selection

        This element is based on the `shadcn-vue radio group <https://www.shadcn-vue.com/docs/components/radio-group>`_
        and supports the props of Quasar's QOptionGroup.

        The options can be specified as a list of values, or as a dictionary mapping values to labels.
        After manipulating the options, call ``update()`` to update the options in the UI.

        :param options: a list ['value1', ...] or dictionary ``{'value1':'label1', ...}`` specifying the options
        :param value: the initial value
        :param on_change: callback to execute when selection changes
        :param required: whether an option must be selected, or the error message to show if none is (default: ``False``)
        """
        super().__init__(options=options, value=value, on_change=on_change, validation=None, required=required)

    def _run_validation(self, return_result: bool) -> str | Awaitable[str | None] | None:
        required = self._required
        if self.value in self._values:
            self._required = False  # a selected option is never missing, even if its value is None, False or ''
        try:
            return super()._run_validation(return_result)
        finally:
            self._required = required

    def _event_args_to_value(self, e: GenericEventArguments) -> Any:
        return self._values[e.args]

    def _value_to_model_value(self, value: Any) -> Any:
        return self._values.index(value) if value in self._values else None

    def _displayed_contents(self, *, only_visible: bool) -> list:
        return [*super()._displayed_contents(only_visible=only_visible), *self._labels]
