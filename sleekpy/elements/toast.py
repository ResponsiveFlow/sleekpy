from types import EllipsisType
from typing import Any, Literal, Self, TypeAlias

from ..context import context
from ..element import Element
from ..events import ClickEventArguments, Handler, UiEventArguments, handle_event

ToastType: TypeAlias = Literal['success', 'info', 'warning', 'error', 'loading'] | None

ToastPosition = Literal['top-left', 'top', 'top-right', 'bottom-left', 'bottom', 'bottom-right']

DEFAULT_TIMEOUT = 5.0


class Toast(Element, component='toast.js'):

    def __init__(self,
                 title: str = '', *,
                 description: str | None = None,
                 type: ToastType = None,  # pylint: disable=redefined-builtin
                 action: str | None = None,
                 on_action: Handler[ClickEventArguments] | None = None,
                 timeout: float | EllipsisType | None = ...,
                 position: ToastPosition = 'bottom-right',
                 close_button: bool = True,
                 on_dismiss: Handler[UiEventArguments] | None = None,
                 ) -> None:
        """Toast

        A short message with a title, an optional description and an optional action.
        Toasts at the same position form a stack, which expands when hovered or focused.
        The properties can be changed while the toast is shown, which restarts its timeout.

        It is based on the `toast of shadcn <https://ui.shadcn.com/docs/components/toast>`_.

        :param title: title of the toast
        :param description: optional second line in a muted color (default: ``None``)
        :param type: "success", "info", "warning", "error" or "loading", which adds an icon (default: ``None``)
        :param action: optional label of a button, which closes the toast (default: ``None``)
        :param on_action: callback which is invoked when the action button is clicked
        :param timeout: seconds after which the toast is dismissed, ``None`` to keep it open
            (default: 5.0, but a "loading" toast stays open)
        :param position: "top-left", "top", "top-right", "bottom-left", "bottom" or "bottom-right"
            (default: "bottom-right")
        :param close_button: whether to show a button to dismiss the toast (default: ``True``)
        :param on_dismiss: callback which is invoked when the toast is dismissed
        """
        with context.client.layout:
            super().__init__()
        self._timeout = timeout
        self._props['title'] = str(title)
        self._props['description'] = description
        self._props['type'] = type
        self._props['action'] = action
        self._props['position'] = position
        self._props['close-button'] = close_button
        self._update_timeout()

        self._dismiss_handlers: list[Handler[UiEventArguments]] = [on_dismiss] if on_dismiss else []
        if on_action:
            self.on_action(on_action)

        def handle_dismiss() -> None:
            for handler in self._dismiss_handlers:
                handle_event(handler, UiEventArguments(sender=self, client=self.client))
            if not self.is_deleted:
                self.delete()
        self.on('dismiss', handle_dismiss, [])

    @property
    def title(self) -> str:
        """Title of the toast."""
        return self._props['title']

    @title.setter
    def title(self, value: str) -> None:
        self._props['title'] = str(value)

    @property
    def description(self) -> str | None:
        """Second line of the toast."""
        return self._props['description']

    @description.setter
    def description(self, value: str | None) -> None:
        self._props['description'] = value

    @property
    def type(self) -> ToastType:
        """Type of the toast."""
        return self._props['type']

    @type.setter
    def type(self, value: ToastType) -> None:
        self._props['type'] = value
        self._update_timeout()

    @property
    def action(self) -> str | None:
        """Label of the action button."""
        return self._props['action']

    @action.setter
    def action(self, value: str | None) -> None:
        self._props['action'] = value

    @property
    def timeout(self) -> float | None:
        """Seconds after which the toast is dismissed, ``None`` if it stays open."""
        return self._props['timeout'] or None

    @timeout.setter
    def timeout(self, value: float | None) -> None:
        self._timeout = value
        self._update_timeout()

    @property
    def position(self) -> ToastPosition:
        """Position on the screen."""
        return self._props['position']

    @position.setter
    def position(self, value: ToastPosition) -> None:
        self._props['position'] = value

    @property
    def close_button(self) -> bool:
        """Whether the toast has a close button."""
        return self._props['close-button']

    @close_button.setter
    def close_button(self, value: bool) -> None:
        self._props['close-button'] = value

    def _update_timeout(self) -> None:
        if isinstance(self._timeout, EllipsisType):
            self._props['timeout'] = 0 if self.type == 'loading' else DEFAULT_TIMEOUT
        else:
            self._props['timeout'] = self._timeout or 0

    def on_action(self, callback: Handler[ClickEventArguments]) -> Self:
        """Add a callback to be invoked when the action button is clicked."""
        self.on('action', lambda _: handle_event(callback, ClickEventArguments(sender=self, client=self.client)), [])
        return self

    def on_dismiss(self, callback: Handler[UiEventArguments]) -> Self:
        """Add a callback to be invoked when the toast is dismissed."""
        self._dismiss_handlers.append(callback)
        return self

    def dismiss(self) -> None:
        """Dismiss the toast."""
        self.run_method('dismiss')

    def set_visibility(self, visible: bool) -> Self:
        raise NotImplementedError('Use `dismiss()` to remove the toast.')

    def _render_markdown(self) -> str:
        return '\n'.join(str(content) for content in (self.title, self.description) if content)

    def _displayed_contents(self, *, only_visible: bool) -> list[Any]:
        return [*super()._displayed_contents(only_visible=only_visible), self.title, self.description, self.action]
