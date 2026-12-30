from typing import Literal, Self

from ..element import Element
from .mixins.sortable_element import SortableElement


class Card(SortableElement, component='card.js', default_classes='nicegui-card'):

    def __init__(self, *,
                 align_items: Literal['start', 'end', 'center', 'baseline', 'stretch'] | None = None,
                 ) -> None:
        """Card

        This element is based on the `shadcn-vue card <https://www.shadcn-vue.com/docs/components/card>`_
        and supports the props of Quasar's `QCard <https://quasar.dev/vue-components/card>`_.
        It provides a container with a thin outline and rounded corners.

        Note:
        In contrast to Quasar's QCard,
        this element has a padding by default and shows outer borders and shadows of nested elements.
        If you want the behavior of QCard, use the ``tight`` method.

        *Updated in version 2.0.0: Don't hide outer borders and shadows of nested elements anymore.*

        :param align_items: alignment of the items in the card ("start", "end", "center", "baseline", or "stretch"; default: ``None``)
        """
        super().__init__()
        if align_items:
            self._classes.append(f'items-{align_items}')

    def tight(self) -> Self:
        """Remove padding and gaps between nested elements."""
        return self.classes('nicegui-card-tight')


class CardSection(Element, component='card_section.js'):

    def __init__(self) -> None:
        """Card Section

        This element is a container with a padding for the content of a card.
        It supports the props of Quasar's `QCardSection <https://quasar.dev/vue-components/card#qcardsection-api>`_.
        """
        super().__init__()


class CardActions(Element, component='card_actions.js'):

    def __init__(self) -> None:
        """Card Actions

        This element is a container which arranges the buttons of a card.
        At the end of a card it is a gray band from edge to edge.
        Set the background with a class like ``bg-transparent`` to remove it.
        It supports the props of Quasar's `QCardActions <https://quasar.dev/vue-components/card#qcardactions-api>`_.
        """
        super().__init__()
