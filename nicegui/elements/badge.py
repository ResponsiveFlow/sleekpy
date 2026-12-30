from typing import Literal

from ..defaults import DEFAULT_PROP, resolve_defaults
from .mixins.color_elements import BackgroundColorElement, TextColorElement
from .mixins.text_element import TextElement

BadgeVariant = Literal['default', 'secondary', 'destructive', 'outline', 'ghost', 'link']


class Badge(TextElement, BackgroundColorElement, TextColorElement, component='badge.js'):
    TEXT_COLOR_PROP = 'text-color'

    @resolve_defaults
    def __init__(self,
                 text: str = '', *,
                 color: str | None = DEFAULT_PROP | 'primary',
                 text_color: str | None = DEFAULT_PROP | None,
                 outline: bool = DEFAULT_PROP | False,
                 variant: BadgeVariant | None = DEFAULT_PROP | None,
                 ) -> None:
        """Badge

        This element is based on the `shadcn-vue badge <https://www.shadcn-vue.com/docs/components/badge>`_.
        It understands the props of Quasar's QBadge like "floating", "transparent" and "multi-line".

        The default color "primary" is the primary color of the shadcn theme (CSS variable ``--primary``).
        Any other color takes precedence over the colors of the ``variant``.

        :param text: the initial value of the text field
        :param color: the color name for the component (either a Quasar, Tailwind, or CSS color or ``None``, default: "primary")
        :param text_color: text color (either a Quasar, Tailwind, or CSS color or ``None``, default: ``None``)
        :param outline: use 'outline' design (colored text and borders only) (default: False)
        :param variant: "default", "secondary", "destructive", "outline", "ghost" or "link" (default: ``None``, i.e. "outline" if ``outline`` is set, otherwise "default")
        """
        super().__init__(text=text, text_color=text_color, background_color=color)
        self._props['outline'] = outline
        self._props.set_optional('variant', variant)

    def _render_markdown(self) -> str:
        return self._text or ''
