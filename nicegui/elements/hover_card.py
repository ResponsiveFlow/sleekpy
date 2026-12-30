from typing import Literal

from ..defaults import DEFAULT_PROP, resolve_defaults
from .mixins.openable_element import OpenableElement


class HoverCard(OpenableElement, component='hover_card.js'):
    LOOPBACK = False  # hovering must not wait for the server

    @resolve_defaults
    def __init__(self, *,
                 side: Literal['top', 'right', 'bottom', 'left'] = DEFAULT_PROP | 'bottom',
                 align: Literal['start', 'center', 'end'] = DEFAULT_PROP | 'center',
                 open_delay: float = DEFAULT_PROP | 0.3,
                 close_delay: float = DEFAULT_PROP | 0.2,
                 ) -> None:
        """Hover Card

        A preview card which appears when the pointer rests on an element, or when the element gets the keyboard focus.
        It is based on Quasar's `QMenu <https://quasar.dev/vue-components/menu>`_ component
        in the look of the `shadcn hover card <https://ui.shadcn.com/docs/components/hover-card>`_.
        It should be placed inside the element where it should be shown.

        In contrast to a tooltip, the content can be any element, and it can be hovered and clicked.
        The card closes when the pointer leaves both the element and the card, or with the Escape key.
        Touch devices have no hover, so the card should only contain additional information.

        :param side: side of the element on which the card appears (default: "bottom")
        :param align: alignment of the card along that side (default: "center")
        :param open_delay: delay in seconds before the card opens (default: 0.3)
        :param close_delay: delay in seconds before the card closes (default: 0.2)
        """
        super().__init__(value=False)

        self._props['side'] = side
        self._props['align'] = align
        self._props['open-delay'] = open_delay
        self._props['close-delay'] = close_delay
