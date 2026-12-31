from ..defaults import DEFAULT_PROP, DEFAULT_PROPS, resolve_defaults
from ..events import Handler, ValueChangeEventArguments
from .input import Input
from .mixins.validation_element import ValidationDict, ValidationFunction


class Textarea(Input):

    @resolve_defaults
    def __init__(self,
                 label: str | None = DEFAULT_PROP | None, *,
                 placeholder: str | None = DEFAULT_PROP | None,
                 value: str = DEFAULT_PROPS['model-value'] | '',
                 on_change: Handler[ValueChangeEventArguments[str]] | None = None,
                 validation: ValidationFunction[str] | ValidationDict[str] | None = None,
                 required: bool | str = DEFAULT_PROP | False,
                 ) -> None:
        """Textarea

        This element is based on the `shadcn-vue textarea <https://www.shadcn-vue.com/docs/components/textarea>`_
        and supports most props of Quasar's QInput, e.g. "rows" and "autogrow".
        With the props "mask", "rules" or "debounce" it is still rendered by Quasar.

        You can use the ``validation`` parameter to define a dictionary of validation rules,
        e.g. ``{'Too long!': lambda value: len(value) < 3}``.
        The key of the first rule that fails will be displayed as an error message.
        Alternatively, you can pass a callable that returns an optional error message.
        To disable the automatic validation on every value change, you can use the ``without_auto_validation`` method.

        :param label: displayed name for the textarea
        :param placeholder: text to show if no value is entered
        :param value: the initial value of the field
        :param on_change: callback to execute when the value changes
        :param validation: dictionary of validation rules or a callable that returns an optional error message (default: None for no validation)
        :param required: whether a value is required, or the error message to show if it is missing (default: ``False``)
        """
        super().__init__(label, placeholder=placeholder, value=value, on_change=on_change,
                         validation=validation, required=required)
        self._props['type'] = 'textarea'
