from typing import Any, Literal

from .. import core
from ..context import context

ARG_MAP = {
    'close_button': 'closeBtn',
    'multi_line': 'multiLine',
}

TYPES = {'positive', 'negative', 'warning', 'info', 'ongoing'}


# pylint: disable=unused-argument
def notify(message: Any, *,
           position: Literal[
               'top-left',
               'top-right',
               'bottom-left',
               'bottom-right',
               'top',
               'bottom',
               'left',
               'right',
               'center',
           ] = 'bottom',
           close_button: bool | str = False,
           type: Literal[  # pylint: disable=redefined-builtin
               'positive',
               'negative',
               'warning',
               'info',
               'ongoing',
           ] | None = None,
           color: str | None = None,
           multi_line: bool = False,
           **kwargs: Any,
           ) -> None:
    r"""Notification

    Displays a notification on the screen.
    It is based on Quasar's `Notify <https://quasar.dev/quasar-plugins/notify>`_ plugin, but looks like a toast of shadcn.
    For a title with a description or an action, see ``ui.toast``.

    :param message: content of the notification
    :param position: position on the screen ("top-left", "top-right", "bottom-left", "bottom-right", "top", "bottom", "left", "right" or "center", default: "bottom")
    :param close_button: optional label of a button to dismiss the notification (default: ``False``)
    :param type: optional type ("positive", "negative", "warning", "info" or "ongoing"), which adds an icon or a spinner
    :param color: optional color name to fill the background
    :param multi_line: enable multi-line notifications
    :param \*\*kwargs: additional options according to `Quasar's Notify API <https://quasar.dev/quasar-plugins/notify#notify-api>`_
    """
    options = {ARG_MAP.get(key, key): value for key, value in locals().items() if key != 'kwargs' and value is not None}
    options['message'] = str(message)
    options.update(kwargs)
    _apply_default_colors(options)
    client = context.client
    client.outbox.enqueue_message('notify', options, client.id)


def _apply_default_colors(options: dict[str, Any]) -> None:
    """Replace Quasar's default colors with those of the theme, see "shadcn/src/notify/style.css" (same logic as in "notification.js").

    The added attributes select shadcn's icon of the type and mark the close button.
    """
    defaults = core.app.config.quasar_config.get('notify', {})
    type_ = options.get('type')
    attrs = {}
    if type_ in TYPES - {'ongoing'} and options.get('icon', defaults.get('icon')) is None:
        attrs['data-icon'] = type_
    if options.get('closeBtn'):
        attrs['data-close'] = ''
    if options.get('color') is None:
        if type_ in TYPES:
            options['color'] = 'popover'
            attrs['data-type'] = type_
            options.setdefault('textColor', 'popover-foreground')
        elif type_ is None and not {'type', 'color', 'textColor'} & defaults.keys():
            options.setdefault('textColor', 'popover-foreground')
    if attrs:
        options['attrs'] = {**attrs, **(options.get('attrs') or {})}
