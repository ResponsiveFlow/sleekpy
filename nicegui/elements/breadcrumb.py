from collections.abc import Callable
from typing import Any, Self

from ..client import Client
from ..element import Element
from ..events import ClickEventArguments, Handler, handle_event
from .menu import Menu
from .mixins.icon_element import IconElement
from .mixins.text_element import TextElement


class Breadcrumb(Element, component='breadcrumb.js'):

    def __init__(self, *, separator: str = 'chevron_right') -> None:
        """Breadcrumb

        The path to the current page, built from ``ui.breadcrumb_item`` elements.
        It has the look of the `shadcn breadcrumb <https://ui.shadcn.com/docs/components/base/breadcrumb>`_.

        Separators are shown automatically between the visible items.

        :param separator: an icon name or a short text which is shown between the items (default: "chevron_right").
            A value of at least two characters consisting only of lowercase letters, digits and underscores
            is an icon name, everything else is shown as text (e.g. "/").
        """
        super().__init__()
        self._props['separator'] = separator


class BreadcrumbItem(IconElement, TextElement, component='breadcrumb_item.js'):

    def __init__(self,
                 text: str = '',
                 target: str | Callable[..., Any] | None = None, *,
                 icon: str | None = None,
                 on_click: Handler[ClickEventArguments] | None = None,
                 ) -> None:
        """Breadcrumb Item

        One step of a ``ui.breadcrumb``.

        With a ``target`` the item is a link, which behaves like ``ui.link``.
        With ``on_click`` but without ``target``, or with a ``ui.menu`` inside, it is a button.
        Without any of these it stands for the current page and is not clickable.

        :param text: the label of the item
        :param target: page function or string that is an absolute URL or relative path from base URL (default: ``None``)
        :param icon: the name of an icon to be displayed before the text (default: ``None``)
        :param on_click: callback which is invoked when the item is clicked
        """
        super().__init__(text=text, icon=icon)

        if isinstance(target, str):
            self._props['href'] = target
        elif callable(target):
            self._props['href'] = Client.page_routes[target]

        if on_click:
            self.on_click(on_click)

    def on_click(self, callback: Handler[ClickEventArguments]) -> Self:
        """Add a callback to be invoked when the item is clicked."""
        self.on('click', lambda _: handle_event(callback, ClickEventArguments(sender=self, client=self.client)), [])
        return self

    def _text_to_model_text(self, text: str) -> None:
        self._props['label'] = text

    def _to_dict(self) -> dict[str, Any]:
        # a menu makes the item a button; other children like tooltips don't, so the frontend can't tell
        dict_ = super()._to_dict()
        if any(isinstance(child, Menu) for child in self):
            dict_['props'] = {**dict_.get('props', {}), 'has-menu': True}
        return dict_

    def _render_markdown(self) -> str:
        label = self._props.get('label') or ''
        href = self._props.get('href')
        return f'[{label}]({href})' if href is not None else label
