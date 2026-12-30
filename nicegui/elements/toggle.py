from typing import Any, Literal

from ..defaults import DEFAULT_PROP, DEFAULT_PROPS, resolve_defaults
from ..events import GenericEventArguments, Handler, ValueChangeEventArguments
from .choice_element import ChoiceElement
from .mixins.disableable_element import DisableableElement

ToggleVariant = Literal['default', 'outline']


class Toggle(ChoiceElement, DisableableElement, component='toggle.js'):

    @resolve_defaults
    def __init__(self,
                 options: list | dict, *,
                 value: Any = DEFAULT_PROPS['model-value'] | None,
                 on_change: Handler[ValueChangeEventArguments[Any]] | None = None,
                 clearable: bool = DEFAULT_PROP | False,
                 variant: ToggleVariant | None = DEFAULT_PROP | None,
                 ) -> None:
        """Toggle

        This element is based on the `shadcn-vue toggle group <https://www.shadcn-vue.com/docs/components/toggle-group>`_
        and supports the props of Quasar's QBtnToggle.

        The options can be specified as a list of values, or as a dictionary mapping values to labels.
        After manipulating the options, call ``update()`` to update the options in the UI.

        :param options: a list ['value1', ...] or dictionary ``{'value1':'label1', ...}`` specifying the options
        :param value: the initial value
        :param on_change: callback to execute when selection changes
        :param clearable: whether the toggle can be cleared by clicking the selected option
        :param variant: "outline" (joined options with a border) or "default" (no border) (default: ``None``, i.e. "outline" unless the prop "flat" is set)
        """
        super().__init__(options=options, value=value, on_change=on_change)
        self._props.set_bool('clearable', clearable)
        self._props.set_optional('variant', variant)

    def _event_args_to_value(self, e: GenericEventArguments) -> Any:
        return self._values[e.args] if e.args is not None else None

    def _value_to_model_value(self, value: Any) -> Any:
        return self._values.index(value) if value in self._values else None

    def _displayed_contents(self, *, only_visible: bool) -> list:
        return [*super()._displayed_contents(only_visible=only_visible), *self._labels]
