from typing import Literal

from ..defaults import DEFAULT_PROP, resolve_defaults
from .mixins.text_element import TextElement

MarkerVariant = Literal['default', 'separator', 'border']


class Marker(TextElement, component='marker.js'):

    @resolve_defaults
    def __init__(self,
                 text: str = '', *,
                 variant: MarkerVariant = DEFAULT_PROP | 'default',
                 icon: str | None = DEFAULT_PROP | None,
                 ) -> None:
        """Marker

        A status line or labelled divider in a conversation,
        based on the `shadcn marker <https://ui.shadcn.com/docs/components/radix/marker>`_.
        Elements like a spinner or a link can be added as children; they follow the icon and the text.

        This element is unrelated to the test markers set with ``.mark()``.

        :param text: the text of the marker
        :param variant: "default", "separator" (centered between two lines) or "border" (line below) (default: "default")
        :param icon: name of an icon in front of the text, hidden from screen readers (default: ``None``)
        """
        super().__init__(text=text)
        self._props['variant'] = variant
        self._props.set_optional('icon', icon)

    def _text_to_model_text(self, text: str) -> None:
        self._props['text'] = text

    def _render_markdown(self) -> str:
        return '\n\n'.join(filter(None, [self.text, self._children_to_markdown()]))
