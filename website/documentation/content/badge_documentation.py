from sleekpy import ui

from . import doc


@doc.demo(ui.badge)
def main_demo() -> None:
    with ui.button('Click me!', on_click=lambda: badge.set_text(int(badge.text) + 1)):
        badge = ui.badge('0', color='red').props('floating')


@doc.demo('Variants', '''
    The `variant` parameter defines the look of a badge.
    `outline=True` is a short form of `variant='outline'`.

    "destructive" is light red; use `color='red'` for a solid red badge.
''')
def variants() -> None:
    with ui.row():
        ui.badge('Default')
        ui.badge('Secondary', variant='secondary')
        ui.badge('Destructive', variant='destructive')
        ui.badge('Outline', variant='outline')
        ui.badge('Ghost', variant='ghost')
        ui.badge('Link', variant='link')


@doc.demo('Colors', '''
    The `color` parameter takes precedence over the colors of the variant.
    It accepts Quasar, Tailwind and CSS colors.
    The text is white unless you set a `text_color`.

    Use a Quasar color like "green-8" or a [custom color](colors#custom_colors) in combination with "outline":
    It colors the text and the border, while Tailwind and CSS colors always fill the background.
''')
def colors() -> None:
    with ui.row():
        ui.badge('Active', color='green-8')
        ui.badge('Pending', color='amber-300', text_color='black')
        ui.badge('Beta', color='#7c3aed')
        ui.badge('Archived', color='green-8', variant='outline')


@doc.demo('Icons', '''
    A badge can contain other elements like an icon.
''')
def icons() -> None:
    with ui.row():
        with ui.badge('Verified', variant='secondary'):
            ui.icon('check')
        with ui.badge(color='blue-8'):
            ui.icon('star')
            ui.label('New')


@doc.demo('Notification badges', '''
    With the "floating" prop, the badge is placed at the top right corner of its parent element, e.g. a button or an avatar.
    A badge without text is a dot.
''')
def notification_badges() -> None:
    with ui.row().classes('gap-8'):
        with ui.button('Messages', variant='outline'):
            ui.badge('3', color='red').props('floating')
        with ui.button(icon='notifications', variant='outline').props('aria-label=Notifications'):
            ui.badge(color='red').props('floating')
        with ui.avatar('person', color='grey-4'):
            ui.badge(color='green').props('floating')


@doc.demo('Long texts', '''
    The text of a badge does not wrap by default.
    Use the "multi-line" prop to allow line breaks.
''')
def long_texts() -> None:
    with ui.card().classes('w-48'):
        ui.badge('This text is too long for a single line', variant='secondary') \
            .props('multi-line')


doc.reference(ui.badge)
