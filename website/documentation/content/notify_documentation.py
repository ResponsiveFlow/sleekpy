from sleekpy import ui

from . import doc


@doc.demo(ui.notify)
def main_demo() -> None:
    ui.button('Say hi!', on_click=lambda: ui.notify('Hi!', close_button='OK'))


@doc.demo('Notification Types', '''
    There are different types that can be used to indicate the nature of the notification.
    Each of these types adds an icon. The background stays neutral.
    Only the icon of "negative" is colored.
    For a title with a description or an action, see [`ui.toast`](toast).

    There is also the type "ongoing", which shows a spinner and has no timeout, so add a `close_button`.
    To remove such a notification from Python, use [`ui.notification`](notification) with `spinner=True` instead.
''')
def notify_colors():
    ui.button('negative', on_click=lambda: ui.notify('error', type='negative'))
    ui.button('positive', on_click=lambda: ui.notify('success', type='positive'))
    ui.button('warning', on_click=lambda: ui.notify('warning', type='warning'))
    ui.button('info', on_click=lambda: ui.notify('info', type='info'))


@doc.demo('Colors', '''
    The `color` parameter fills the whole notification.
    It accepts [Quasar colors](https://quasar.dev/style/color-palette#color-list) and
    [custom colors](colors#custom_colors).
    Pass `textColor` if the text is hard to read on it.
''')
def filled():
    ui.button('Red', on_click=lambda: ui.notify('Deleted', color='negative'))
    ui.button('Yellow', on_click=lambda: ui.notify('Careful', color='yellow', textColor='black'))


@doc.demo('Caption', '''
    You can pass all options of [Quasar's Notify API](https://quasar.dev/quasar-plugins/notify#notify-api).
    For example, `caption` adds a second line in a muted color, `progress` shows the remaining time,
    and `timeout` is the duration in milliseconds.
''')
def caption():
    ui.button('Create event', on_click=lambda: ui.notify(
        'Event has been created',
        caption='Sunday, December 3 at 9:00 AM',
        close_button='OK',
        progress=True,
        timeout=8000,
    ))


@doc.demo('Multiline Notifications', '''
    To allow a notification text to span multiple lines, it is sufficient to set `multi_line=True`.
    If manual newline breaks are required (e.g. `\\n`), you need to define a CSS style and pass it to the notification as shown in the example.
''')
def multiline():
    ui.html('<style>.multi-line-notification { white-space: pre-line; }</style>', sanitize=False)
    ui.button('show', on_click=lambda: ui.notify(
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit. \n'
        'Hic quisquam non ad sit assumenda consequuntur esse inventore officia. \n'
        'Corrupti reiciendis impedit vel, '
        'fugit odit quisquam quae porro exercitationem eveniet quasi.',
        multi_line=True,
        classes='multi-line-notification',
    ))
