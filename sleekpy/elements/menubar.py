from ..element import Element
from .menu import Menu
from .mixins.disableable_element import DisableableElement
from .mixins.label_element import LabelElement


class Menubar(Element, component='menubar.js'):

    def __init__(self) -> None:
        """Menubar

        A horizontal bar of menus, as known from desktop applications.
        It has the look of the `shadcn menubar <https://ui.shadcn.com/docs/components/base/menubar>`_.
        It contains ``ui.menubar_menu`` elements.

        A click on a name opens its menu.
        While a menu is open, pointing at another name switches to it.
        The left and right arrow keys move between the menus.
        """
        super().__init__()


class MenubarMenu(LabelElement, DisableableElement, Menu, component='menubar_menu.js'):
    LOOPBACK = False  # switching menus must not wait for the server

    def __init__(self, label: str = '') -> None:
        """Menubar Menu

        A name in a ``ui.menubar`` together with its menu.
        It is a ``ui.menu``, so it has the same value and methods and contains ``ui.menu_item`` and ``ui.separator`` elements.

        Classes and styles apply to the name in the bar.
        Use the ``content-class`` and ``content-style`` props for the menu.
        The other props are those of
        `Quasar's QMenu <https://quasar.dev/vue-components/menu>`_ component.

        :param label: the name shown in the bar
        """
        super().__init__(label=label)
