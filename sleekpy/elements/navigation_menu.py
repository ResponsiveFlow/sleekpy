from collections.abc import Callable
from typing import Any

from ..element import Element
from .link import Link
from .tooltip import Tooltip


class NavigationMenu(Element, component='navigation_menu.js'):

    def __init__(self) -> None:
        """Navigation Menu

        The navigation bar of a website with links and panels.
        It has the look of the `shadcn navigation menu <https://ui.shadcn.com/docs/components/base/navigation-menu>`_.
        It contains ``ui.navigation_menu_item`` elements.
        """
        super().__init__()


class NavigationMenuLink(Link, component='navigation_menu_link.js'):

    def __init__(self,
                 text: str = '',
                 target: Callable[..., Any] | str | Element = '#', *,
                 description: str | None = None,
                 new_tab: bool = False,
                 active: bool = False,
                 ) -> None:
        """Navigation Menu Link

        A link with an optional description, to be used in the panel of a ``ui.navigation_menu_item``.
        It is a ``ui.link``.

        :param text: the title of the link
        :param target: page function, SleekPy element on the same page or string that is an absolute URL or relative path
            from base URL
        :param description: text which is shown below the title (default: ``None``)
        :param new_tab: open link in new tab (default: ``False``)
        :param active: whether the link is marked as the current page (default: ``False``)
        """
        super().__init__(text=text, target=target, new_tab=new_tab)
        self._props.set_optional('description', description)
        self._props.set_bool('active', active)

    def _text_to_model_text(self, text: str) -> None:
        self._props['label'] = text

    def _displayed_contents(self, *, only_visible: bool) -> list:
        return [*super()._displayed_contents(only_visible=only_visible), self._props.get('description')]

    def _render_markdown(self) -> str:
        return f'[{self._props.get("label") or ""}]({self._props["href"]})'


class NavigationMenuItem(Link, component='navigation_menu_item.js'):

    def __init__(self,
                 text: str = '',
                 target: Callable[..., Any] | str | Element | None = None, *,
                 new_tab: bool = False,
                 active: bool = False,
                 ) -> None:
        """Navigation Menu Item

        One entry of a ``ui.navigation_menu``.

        Without content it is a link, which behaves like ``ui.link``.
        With content it is a button, which opens a panel with this content on hover, click and keyboard.
        The ``target`` is not used then.

        Classes and styles apply to the entry in the bar.
        Use the ``content-class`` and ``content-style`` props for the panel.
        The props ``open-delay`` and ``close-delay`` are the delays in seconds for hovering.

        :param text: the label of the item
        :param target: page function, SleekPy element on the same page or string that is an absolute URL or relative path
            from base URL (default: ``None``)
        :param new_tab: open link in new tab (default: ``False``)
        :param active: whether the item is marked as the current page or section (default: ``False``)
        """
        super().__init__(text=text, target='#' if target is None else target, new_tab=new_tab)
        if target is None:
            del self._props['href']
        self._props.set_bool('active', active)

    def _text_to_model_text(self, text: str) -> None:
        self._props['label'] = text

    def _has_panel(self) -> bool:
        return any(not isinstance(child, Tooltip) for child in self)

    def _to_dict(self) -> dict[str, Any]:
        # a tooltip describes the item, any other child is the content of its panel
        dict_ = super()._to_dict()
        if self._has_panel():
            dict_['props'] = {**dict_.get('props', {}), 'has-panel': True}
        return dict_

    def _render_markdown(self) -> str:
        label = self._props.get('label') or ''
        if self._has_panel():
            return '\n\n'.join(filter(None, [label, self._children_to_markdown()]))
        href = self._props.get('href')
        return f'[{label}]({href})' if href is not None else label


for _link_class in (NavigationMenuLink, NavigationMenuItem):
    _link_class.default_classes(remove='nicegui-link')
