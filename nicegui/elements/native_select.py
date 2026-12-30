from typing import Any, Literal

from ..defaults import DEFAULT_PROP, DEFAULT_PROPS, resolve_defaults
from ..events import GenericEventArguments, Handler, ValueChangeEventArguments
from .choice_element import ChoiceElement
from .mixins.disableable_element import DisableableElement
from .mixins.label_element import LabelElement
from .mixins.validation_element import ValidationDict, ValidationElement, ValidationFunction


class NativeSelect(LabelElement, ValidationElement[Any], ChoiceElement, DisableableElement,
                   component='native_select.js'):

    @resolve_defaults
    def __init__(self,
                 options: list | dict, *,
                 label: str | None = DEFAULT_PROP | None,
                 value: Any = DEFAULT_PROPS['model-value'] | None,
                 on_change: Handler[ValueChangeEventArguments[Any]] | None = None,
                 placeholder: str | None = DEFAULT_PROP | None,
                 size: Literal['default', 'sm'] = DEFAULT_PROP | 'default',
                 validation: ValidationFunction[Any] | ValidationDict[Any] | None = None,
                 required: bool | str = DEFAULT_PROP | False,
                 ) -> None:
        """Native Select

        A styled HTML ``<select>`` element, based on the
        `shadcn native select <https://ui.shadcn.com/docs/components/native-select>`_.
        The list of options is drawn by the browser or operating system, which works well on phones.
        For multiple selection, filtering, chips or custom options use ``ui.select``.

        The options can be specified as a list of values, or as a dictionary mapping values to labels.
        In a dictionary, every entry whose value is a list or dictionary is a group of options:
        its key is the heading and its value specifies the options of the group like above.
        Other entries are options outside of a group.
        After manipulating the options, call ``update()`` to update the options in the UI.

        You can use the ``validation`` parameter to define a dictionary of validation rules,
        e.g. ``{'Too long!': lambda value: len(value) < 3}``.
        The key of the first rule that fails will be displayed as an error message.
        Alternatively, you can pass a callable that returns an optional error message.
        To disable the automatic validation on every value change, you can use the ``without_auto_validation`` method.

        :param options: a list ['value1', ...], a dictionary ``{'value1':'label1', ...}``
            or a dictionary of groups ``{'group1': ['value1', ...], ...}`` specifying the options
        :param label: the label to display above the selection
        :param value: the initial value
        :param on_change: callback to execute when selection changes
        :param placeholder: text to show while the value is ``None``
        :param size: height of the select, "default" (32px) or "sm" (28px)
        :param validation: dictionary of validation rules or a callable that returns an optional error message (default: None for no validation)
        :param required: whether a value is required, or the error message to show if it is missing (default: ``False``)
        """
        self._is_showing_popup = False  # only used by the user simulation
        super().__init__(label=label, options=options, value=value, on_change=on_change,
                         validation=validation, required=required)
        with self._props.suspend_updates():
            self._props['for'] = self.html_id  # the label and tooltips belong to the <select>
            self._props.set_optional('placeholder', placeholder)
            if size != 'default':
                self._props['size'] = size

    def _grouped_options(self) -> list[tuple[str | None, list[tuple[Any, Any]]]]:
        """Return the options as a list of (group, [(value, label), ...]), the group being ``None`` outside of groups."""
        if isinstance(self.options, list):
            return [(None, [(option, option) for option in self.options])]
        groups: list[tuple[str | None, list[tuple[Any, Any]]]] = []
        for key, item in self.options.items():
            if isinstance(item, list):
                groups.append((str(key), [(option, option) for option in item]))
            elif isinstance(item, dict):
                groups.append((str(key), list(item.items())))
            else:
                groups.append((None, [(key, item)]))
        return groups

    def _update_values_and_labels(self) -> None:
        pairs = [pair for _, options in self._grouped_options() for pair in options]
        self._values = [value for value, _ in pairs]
        self._labels = [label for _, label in pairs]

    def _update_options(self) -> None:
        super()._update_options()
        options: list[dict[str, Any]] = []
        index = 0
        for group, pairs in self._grouped_options():
            items = [{'value': index + i, 'label': label} for i, (_, label) in enumerate(pairs)]
            index += len(pairs)
            if group is None:
                options.extend(items)
            else:
                options.append({'group': group, 'options': items})
        self._props['options'] = options

    def _to_valid_value(self, value: Any) -> Any:
        self._update_values_and_labels()
        return value if value in self._values else None

    def _event_args_to_value(self, e: GenericEventArguments) -> Any:
        return self._values[e.args]

    def _value_to_model_value(self, value: Any) -> Any:
        return self._values.index(value) if value in self._values else None

    def _displayed_contents(self, *, only_visible: bool) -> list:
        if self.value in self._values:
            selected = [str(self._labels[self._values.index(self.value)])]
        else:
            selected = [self._props['placeholder']] if 'placeholder' in self._props else []
        option_labels = [str(label) for label in self._labels] if self._is_showing_popup else []
        return [*super()._displayed_contents(only_visible=only_visible), *selected, *option_labels]
