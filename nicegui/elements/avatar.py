from ..defaults import DEFAULT_PROP, resolve_defaults
from .mixins.color_elements import BackgroundColorElement, TextColorElement
from .mixins.icon_element import IconElement


class Avatar(IconElement, BackgroundColorElement, TextColorElement, component='avatar.js'):
    TEXT_COLOR_PROP = 'text-color'

    @resolve_defaults
    def __init__(self,
                 icon: str | None = None, *,
                 color: str | None = DEFAULT_PROP | None,
                 text_color: str | None = DEFAULT_PROP | None,
                 size: str | None = DEFAULT_PROP | None,
                 font_size: str | None = DEFAULT_PROP | None,
                 square: bool = DEFAULT_PROP | False,
                 rounded: bool = DEFAULT_PROP | False,
                 ) -> None:
        """Avatar

        This element is based on the `shadcn-vue avatar <https://www.shadcn-vue.com/docs/components/avatar>`_.
        It has the interface of Quasar's QAvatar.

        By default it has the muted colors of the shadcn theme.
        The color "primary" is the primary color of the theme (CSS variable ``--primary``) with a contrasting text color.
        Other colors keep the text color of the surroundings, unless ``text_color`` is set.

        :param icon: name of the icon or image path with "img:" prefix (e.g. "map", "img:path/to/image.png")
        :param color: background color (either a Quasar, Tailwind, or CSS color or ``None``, default: ``None``, i.e. muted)
        :param text_color: text color (either a Quasar, Tailwind, or CSS color or ``None``, default: ``None``)
        :param size: size in CSS units, including unit name or standard size name (xs|sm|md|lg|xl) (e.g. "16px", "2rem", default: "32px")
        :param font_size: size in CSS units, including unit name, of the content (icon, text) (e.g. "18px", "2rem")
        :param square: removes border-radius so borders are squared (default: False)
        :param rounded: applies a small standard border-radius for a squared shape of the component (default: False)
        """
        super().__init__(background_color=color, text_color=text_color, icon=icon)

        self._props['square'] = square
        self._props['rounded'] = rounded
        self._props.set_optional('size', size)
        self._props.set_optional('font-size', font_size)
