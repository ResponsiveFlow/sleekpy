from pathlib import Path
from typing import Any, Literal, Self

from ..events import ClickEventArguments, Handler, handle_event
from .mixins.icon_element import IconElement
from .mixins.source_element import SourceElement

AttachmentState = Literal['idle', 'uploading', 'processing', 'error', 'done']


class Attachment(IconElement, SourceElement, component='attachment.js'):

    def __init__(self,
                 title: str = '', *,
                 description: str | None = None,
                 icon: str = 'description',
                 image: str | Path | None = None,
                 state: AttachmentState = 'done',
                 size: Literal['default', 'sm', 'xs'] = 'default',
                 orientation: Literal['horizontal', 'vertical'] = 'horizontal',
                 on_click: Handler[ClickEventArguments] | None = None,
                 ) -> None:
        """Attachment

        A card for a file or an image with its name, optional metadata, an upload state and actions.
        Children of the element are its actions, e.g. icon buttons at the end of the card.

        It is based on the `attachment of shadcn <https://ui.shadcn.com/docs/components/attachment>`_.

        :param title: name of the file
        :param description: optional second line in a muted color, e.g. the file size (default: ``None``)
        :param icon: name of the icon (default: "description", a file)
        :param image: URL or local path of an image which is shown instead of the icon (default: ``None``)
        :param state: "idle", "uploading", "processing", "error" or "done" (default: "done")
        :param size: "default", "sm" or "xs" (default: "default")
        :param orientation: "horizontal" or "vertical" (default: "horizontal")
        :param on_click: optional callback, which makes the whole card (except for the actions) clickable
        """
        super().__init__(icon=icon, source=image)
        self._props['title'] = str(title)
        self._props['description'] = description
        self._props['state'] = state
        self._props['size'] = size
        self._props['orientation'] = orientation
        if on_click:
            self.on_click(on_click)

    @property
    def title(self) -> str:
        """Name of the file."""
        return self._props['title']

    @title.setter
    def title(self, value: str) -> None:
        self._props['title'] = str(value)

    @property
    def description(self) -> str | None:
        """Second line of the card."""
        return self._props['description']

    @description.setter
    def description(self, value: str | None) -> None:
        self._props['description'] = value

    @property
    def state(self) -> AttachmentState:
        """Upload state."""
        return self._props['state']

    @state.setter
    def state(self, value: AttachmentState) -> None:
        self._props['state'] = value

    def on_click(self, callback: Handler[ClickEventArguments]) -> Self:
        """Add a callback to be invoked when the card is clicked."""
        self._props['clickable'] = True
        self.on('click', lambda _: handle_event(callback, ClickEventArguments(sender=self, client=self.client)), [])
        return self

    def _render_markdown(self) -> str:
        return '\n'.join(str(content) for content in (self.title, self.description) if content)

    def _displayed_contents(self, *, only_visible: bool) -> list[Any]:
        return [*super()._displayed_contents(only_visible=only_visible), self.title, self.description]
