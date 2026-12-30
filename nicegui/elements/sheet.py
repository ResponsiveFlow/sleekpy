from typing import Literal

from ..defaults import DEFAULT_PROP, DEFAULT_PROPS, resolve_defaults
from .dialog import Dialog

SheetSide = Literal['left', 'right', 'top', 'bottom']


class Sheet(Dialog, component='sheet.js'):

    @resolve_defaults
    def __init__(self,
                 side: SheetSide = DEFAULT_PROP | 'right', *,
                 value: bool = DEFAULT_PROPS['model-value'] | False,
                 ) -> None:
        """Sheet

        A panel which floats above the page at one of its edges, e.g. to edit something without leaving the page.
        It has the look of the `shadcn drawer <https://ui.shadcn.com/docs/components/base/drawer>`_
        and is used like ``ui.dialog``: it can be opened, closed, awaited and submitted.

        For a navigation menu which is part of the page use ``ui.left_drawer`` or ``ui.right_drawer`` instead.

        It is closed by clicking outside, pressing ESC, or swiping it towards the edge on a touch screen.
        To make it persistent, set ``.props('persistent')`` on the sheet.

        Note: The sheet is an element.
        That means it is not removed when closed, but only hidden.
        You should either create it only once and then reuse it, or remove it with ``.clear()`` after dismissal.

        :param side: the edge where the sheet is placed ("left", "right", "top" or "bottom", default: "right")
        :param value: whether the sheet should be opened on creation (default: ``False``)
        """
        super().__init__(value=value)
        self._props['side'] = side
