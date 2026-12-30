from typing import Self

from ..element import Element


class ContextMenu(Element, component='menu.js'):

    def __init__(self) -> None:
        """Context Menu

        Creates a context menu in the style of shadcn.
        It is based on Quasar's `QMenu <https://quasar.dev/vue-components/menu>`_ component and supports its props.
        The context menu should be placed inside the element where it should be shown.
        It is automatically opened when the user right-clicks on the element and appears at the mouse position.
        """
        super().__init__()
        self._props['context-menu'] = True
        self._props['touch-position'] = True

    def open(self) -> Self:
        """Open the context menu."""
        self.run_method('show')
        return self

    def close(self) -> Self:
        """Close the context menu."""
        self.run_method('hide')
        return self
