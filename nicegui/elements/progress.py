from ..defaults import DEFAULT_PROP, resolve_defaults
from .label import Label as label
from .mixins.color_elements import TextColorElement
from .mixins.value_element import ValueElement


class LinearProgress(ValueElement[float], TextColorElement, component='linear_progress.js'):
    VALUE_PROP = 'value'

    @resolve_defaults
    def __init__(self,
                 value: float = DEFAULT_PROP | 0.0, *,
                 size: str | None = DEFAULT_PROP | None,
                 show_value: bool = True,
                 color: str | None = DEFAULT_PROP | 'primary',
                 ) -> None:
        """Linear Progress

        A linear progress bar based on the `shadcn-vue progress <https://www.shadcn-vue.com/docs/components/progress>`_.
        It supports the props of Quasar's QLinearProgress.

        :param value: the initial value of the field (from 0.0 to 1.0)
        :param size: the height of the progress bar (default: "20px" with value label and "4px" without)
        :param show_value: whether to show a value label in the center (default: ``True``)
        :param color: color (either a Quasar, Tailwind, or CSS color or ``None``, default: "primary")
        """
        super().__init__(value=value, on_value_change=None, text_color=color)
        self._props['size'] = size if size is not None else '20px' if show_value else '4px'

        if show_value:
            with self:
                label().props('data-slot=progress-value').bind_text_from(self, 'value')


class CircularProgress(ValueElement[float], TextColorElement, component='circular_progress.js'):
    VALUE_PROP = 'value'

    @resolve_defaults
    def __init__(self,
                 value: float = DEFAULT_PROP | 0.0, *,
                 min: float = DEFAULT_PROP | 0.0,  # pylint: disable=redefined-builtin
                 max: float = DEFAULT_PROP | 1.0,  # pylint: disable=redefined-builtin
                 size: str = DEFAULT_PROP | 'xl',
                 show_value: bool = True,
                 color: str | None = DEFAULT_PROP | 'primary',
                 ) -> None:
        """Circular Progress

        A circular progress bar in the look of ``ui.linear_progress``.
        It supports the props of Quasar's
        `QCircularProgress <https://quasar.dev/vue-components/circular-progress>`_.

        :param value: the initial value of the field
        :param min: the minimum value (default: 0.0)
        :param max: the maximum value (default: 1.0)
        :param size: the size of the progress circle (default: "xl")
        :param show_value: whether to show a value label in the center (default: ``True``)
        :param color: color (either a Quasar, Tailwind, or CSS color or ``None``, default: "primary")
        """
        super().__init__(value=value, on_value_change=None, text_color=color)
        self._props['min'] = min
        self._props['max'] = max
        self._props['size'] = size
        self._props['show-value'] = True  # always activate the default slot because this is expected by ui.element

        if show_value:
            with self:
                label().classes('absolute-center').style('font-size: 0.75rem').bind_text_from(self, 'value')
