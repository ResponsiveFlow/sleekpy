import asyncio
from typing import Literal, Self

from ..defaults import DEFAULT_PROP, resolve_defaults
from ..events import ClickEventArguments, Handler, handle_event
from .mixins.cancelable_wait_element import CancelableWaitElement
from .mixins.color_elements import BackgroundColorElement
from .mixins.disableable_element import DisableableElement
from .mixins.icon_element import IconElement
from .mixins.text_element import TextElement

ButtonVariant = Literal['default', 'outline', 'ghost', 'secondary', 'destructive', 'link']
ButtonSize = Literal['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg']


class Button(IconElement, TextElement, DisableableElement, BackgroundColorElement, CancelableWaitElement,
             component='button.js'):

    @resolve_defaults
    def __init__(self,
                 text: str = '', *,
                 on_click: Handler[ClickEventArguments] | None = None,
                 color: str | None = DEFAULT_PROP | 'primary',
                 icon: str | None = DEFAULT_PROP | None,
                 variant: ButtonVariant | None = DEFAULT_PROP | None,
                 size: ButtonSize | None = DEFAULT_PROP | None,
                 ) -> None:
        """Button

        This element is based on the `shadcn-vue button <https://www.shadcn-vue.com/docs/components/button>`_.
        Common props of Quasar's QBtn like "flat", "outline", "round" and "dense" are translated to the shadcn look.

        The ``color`` parameter accepts a Quasar color, a Tailwind color, or a CSS color.
        The default "primary" is the primary color of the shadcn theme (CSS variable ``--primary``).
        Any other color takes precedence over the colors of the ``variant``.
        If a Quasar color is used, the button will be styled according to the Quasar theme including the color of the text.
        Note that there are colors like "red" being both a Quasar color and a CSS color.
        In such cases the Quasar color will be used.

        :param text: the label of the button
        :param on_click: callback which is invoked when the button is pressed
        :param color: the color of the button (either a Quasar, Tailwind, or CSS color or ``None``, default: 'primary')
        :param icon: the name of an icon to be displayed on the button (default: ``None``)
        :param variant: "default", "outline", "ghost", "secondary", "destructive" or "link" (default: ``None``, i.e. "default" unless props like "flat" are set)
        :param size: "xs", "sm", "default", "lg" or, for square icon buttons, "icon", "icon-xs", "icon-sm", "icon-lg" (default: ``None``, i.e. "default")
        """
        self._clicked_waiters: set[asyncio.Event] = set()
        self._clicked_waiters_registered = False
        super().__init__(text=text, background_color=color, icon=icon)
        self._props.set_optional('variant', variant)
        self._props.set_optional('size', size)

        if on_click:
            self.on_click(on_click)

    def on_click(self, callback: Handler[ClickEventArguments]) -> Self:
        """Add a callback to be invoked when the button is clicked."""
        self.on('click', lambda _: handle_event(callback, ClickEventArguments(sender=self, client=self.client)), [])
        return self

    def _render_markdown(self) -> str:
        if label := self._props.get('label'):
            return f'[Button: {label}]'
        if aria_label := self._props.get('aria-label'):
            return f'[Button: {aria_label}]'
        if icon := self._props.get('icon'):
            return f'[Button: icon:{icon}]'
        children = self._children_to_markdown().strip()
        if children and '\n' not in children and '[' not in children and ']' not in children:
            # only surface single plain lines of child content that doesn't garble the "[Button: ...]" wrapper
            return f'[Button: {children}]'
        return '[Button]'

    def _text_to_model_text(self, text: str) -> None:
        self._props['label'] = text

    async def clicked(self) -> None:
        """Wait until the button is clicked.

        *Updated in version 3.17.0: Awaiting the button click cancels the awaiting task
        when the button is deleted, e.g. because the client disconnected.*
        """
        if not self._clicked_waiters_registered:
            def wake_clicked_waiters() -> None:
                for event in self._clicked_waiters:
                    event.set()
            self.on('click', wake_clicked_waiters, [])
            self._clicked_waiters_registered = True
        event = asyncio.Event()
        self._clicked_waiters.add(event)
        try:
            await self._wait_for(event)
        finally:
            self._clicked_waiters.discard(event)
