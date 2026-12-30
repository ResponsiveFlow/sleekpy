from typing import Literal, Self, cast

from ..binding import BindableProperty
from ..defaults import DEFAULT_PROP, resolve_defaults
from .mixins.text_element import TextElement

BubbleVariant = Literal['default', 'secondary', 'muted', 'tinted', 'outline', 'ghost', 'destructive']


class Bubble(TextElement, component='bubble.js'):
    reactions = BindableProperty(
        on_change=lambda sender, reactions: cast(Self, sender)._handle_reactions_change(reactions))  # pylint: disable=protected-access

    @resolve_defaults
    def __init__(self,
                 text: str = '', *,
                 variant: BubbleVariant = DEFAULT_PROP | 'default',
                 align: Literal['start', 'end'] = DEFAULT_PROP | 'start',
                 reactions: list[str] | None = None,
                 ) -> None:
        """Bubble

        A message bubble, based on the `shadcn bubble <https://ui.shadcn.com/docs/components/radix/bubble>`_.
        It is only the surface of a message; use ``ui.chat_message`` for a message with avatar, name and timestamp.
        Elements can be added to the bubble as children.

        :param text: the plain text of the message (line breaks are kept)
        :param variant: "default", "secondary", "muted", "tinted", "outline", "ghost" or "destructive" (default: "default")
        :param align: "start" or "end" (default: "start")
        :param reactions: short texts like emojis which overlap the bottom edge of the bubble (default: ``None``)
        """
        super().__init__(text=text)
        self._props['variant'] = variant
        self._props['align'] = align
        self.reactions = list(reactions or [])
        self._props['reactions'] = self.reactions

    def set_reactions(self, reactions: list[str] | None) -> Self:
        """Set the reactions of this bubble.

        :param reactions: the new reactions
        """
        self.reactions = list(reactions or [])
        return self

    def _handle_reactions_change(self, reactions: list[str] | None) -> None:
        self._props['reactions'] = list(reactions or [])
        self.update()

    def _text_to_model_text(self, text: str) -> None:
        self._props['text'] = text

    def _displayed_contents(self, *, only_visible: bool) -> list:
        return [*super()._displayed_contents(only_visible=only_visible), *(self.reactions or [])]

    def _render_markdown(self) -> str:
        return '\n\n'.join(filter(None, [self.text, self._children_to_markdown()]))
