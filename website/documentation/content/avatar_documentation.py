from nicegui import ui

from . import doc


@doc.demo(ui.avatar)
def main_demo() -> None:
    with ui.row():
        ui.avatar('person')
        ui.avatar('favorite', color='primary')
        ui.avatar('img:https://nicegui.io/logo_square.png', color='blue-2')
        with ui.avatar():
            ui.label('NG')


@doc.demo('Photos and initials', '''
    Put a `ui.image` inside of a `ui.avatar` to show a photo.
    It is cropped to the shape of the avatar.

    Without a photo you can show initials with a `ui.label`.
''')
def photos() -> None:
    with ui.row():
        with ui.avatar(size='lg'):
            ui.image('https://robohash.org/robot?bgset=bg2')
        with ui.avatar(size='lg'):
            ui.label('AL')


@doc.demo('Sizes and shapes', '''
    The size can be "xs", "sm", "md" (default), "lg", "xl" or a CSS size like "64px".
    The content grows with the avatar.
    Use `font_size` to set the size of the content yourself.

    Avatars are round, unless you set `square` or `rounded`.
''')
def sizes_and_shapes() -> None:
    with ui.row().classes('items-center'):
        ui.avatar('star', size='sm')
        ui.avatar('star')
        ui.avatar('star', size='lg')
        ui.avatar('star', size='64px', font_size='48px')
        ui.avatar('star', square=True)
        ui.avatar('star', rounded=True)


@doc.demo('Colors', '''
    An avatar has muted colors by default.
    The color "primary" is the primary color of the theme.
    Quasar, Tailwind and CSS colors work as well.
    They keep the text color of the surroundings, so you may want to set `text_color`.
''')
def colors() -> None:
    with ui.row():
        ui.avatar('home')
        ui.avatar('home', color='primary')
        ui.avatar('home', color='red-10', text_color='white')
        ui.avatar('home', color='emerald-200', text_color='emerald-900')
        ui.avatar('home', color='#ffcc00', text_color='black')


@doc.demo('Status badge', '''
    A floating `ui.badge` sits at the top right corner of an avatar.
    For a dot at the bottom right corner you can add a small element with Tailwind classes.
''')
def status_badge() -> None:
    with ui.row().classes('gap-8'):
        with ui.avatar('person'):
            ui.badge(color='green').props('floating')
        with ui.avatar('person', size='lg'):
            ui.element('span').classes('absolute bottom-0 right-0 size-3 rounded-full bg-green-500 ring-2 '
                                       'ring-white dark:ring-black')


@doc.demo('Group of avatars', '''
    There is no special element for a group of avatars.
    Remove the gap of a row, let the avatars overlap with `-space-x-2`
    and separate them with a ring in the color of the background.
''')
def group() -> None:
    with ui.row().classes('gap-0 -space-x-2'):
        for name in ['Ada', 'Bob', 'Eve']:
            with ui.avatar().classes('ring-2 ring-white dark:ring-black'):
                ui.image(f'https://robohash.org/{name}?bgset=bg2')
        with ui.avatar().classes('ring-2 ring-white dark:ring-black'):
            ui.label('+3')


doc.reference(ui.avatar)
