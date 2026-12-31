from typing import Literal, Self

from ..defaults import DEFAULT_PROP, resolve_defaults
from ..events import Handler, UiEventArguments, handle_event
from .mixins.text_element import TextElement

BannerVariant = Literal['default', 'secondary', 'outline']


class Banner(TextElement, component='banner.js'):

    @resolve_defaults
    def __init__(self,
                 text: str = '', *,
                 variant: BannerVariant = DEFAULT_PROP | 'default',
                 icon: str | None = DEFAULT_PROP | None,
                 closable: bool = DEFAULT_PROP | False,
                 on_close: Handler[UiEventArguments] | None = None,
                 ) -> None:
        """Banner

        A bar across the page for an announcement, usually above everything else.
        Elements like a link or a small button can be added as children; they follow the icon and the text.

        The banner scrolls with the page.
        Put it into a ``ui.header`` to keep it in view.

        :param text: the text of the banner
        :param variant: "default" (primary color), "secondary" (muted) or "outline" (line below) (default: "default")
        :param icon: name of an icon in front of the text, hidden from screen readers (default: ``None``)
        :param closable: whether to show a button which hides the banner (default: ``False``)
        :param on_close: callback which is invoked when the user closes the banner, e.g. to remember it (default: ``None``)
        """
        super().__init__(text=text)
        self._props['variant'] = variant
        self._props.set_optional('icon', icon)
        self._props['closable'] = closable
        self._close_handlers = [on_close] if on_close else []
        self.on('close', self._handle_close, [])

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
