from typing import Literal, Self

from ..defaults import DEFAULT_PROP, resolve_defaults
from ..events import Handler, UiEventArguments, handle_event
from .mixins.text_element import TextElement

BannerVariant = Literal['default', 'secondary', 'outline']
BannerPosition = Literal['top', 'bottom', 'left', 'right']


class Banner(TextElement, component='banner.js'):

    @resolve_defaults
    def __init__(self,
                 text: str = '', *,
                 variant: BannerVariant = DEFAULT_PROP | 'default',
                 position: BannerPosition | None = DEFAULT_PROP | None,
                 sticky: bool = DEFAULT_PROP | False,
                 icon: str | None = DEFAULT_PROP | None,
                 closable: bool = DEFAULT_PROP | False,
                 remember: Literal['session'] | float | None = DEFAULT_PROP | None,
                 on_close: Handler[UiEventArguments] | None = None,
                 ) -> None:
        """Banner

        A bar across the page for an announcement, usually above everything else.
        Elements like a link or a small button can be added as children; they follow the icon and the text.

        By default the banner is placed like any other element and scrolls with the page.
        With the ``position`` "top" or "bottom" it is the first or last thing on the page, wherever it is created.
        Add ``sticky=True`` to keep it in view while the page scrolls.
        At the "left" and "right" the text is vertical and the banner always stays in view.
        The page gets a padding of the same size, so that the banner doesn't cover its content.

        :param text: the text of the banner
        :param variant: "default" (primary color), "secondary" (muted) or "outline" (line at the edge) (default: "default")
        :param position: edge of the page, "top", "bottom", "left" or "right" (default: ``None``, i.e. where it is created)
        :param sticky: whether a banner at the top or bottom stays in view while scrolling (default: ``False``)
        :param icon: name of an icon in front of the text, hidden from screen readers (default: ``None``)
        :param closable: whether to show a button which hides the banner (default: ``False``)
        :param remember: how long the browser keeps a closed banner away: "session" until the browser tab is closed,
            or a number of days (default: ``None``, i.e. until the page is loaded again);
            a banner with another text is shown nevertheless
        :param on_close: callback which is invoked when the user closes the banner (default: ``None``)
        """
        super().__init__(text=text)
        self._props['variant'] = variant
        self._props.set_optional('position', position)
        self._props.set_bool('sticky', sticky)
        self._props.set_optional('icon', icon)
        self._props['closable'] = closable
        self._props.set_optional('remember', remember)
        self._close_handlers = [on_close] if on_close else []
        self.on('close', self._handle_close, [])
        self.on('remembered', lambda: self.set_visibility(False), [])

    def on_close(self, callback: Handler[UiEventArguments]) -> Self:
        """Add a callback to be invoked when the user closes the banner."""
        self._close_handlers.append(callback)
        return self

    def _handle_close(self) -> None:
        self.set_visibility(False)
        for handler in self._close_handlers:
            handle_event(handler, UiEventArguments(sender=self, client=self.client))

    def _text_to_model_text(self, text: str) -> None:
        self._props['text'] = text

    def _render_markdown(self) -> str:
        return '\n\n'.join(filter(None, [self.text, self._children_to_markdown()]))
