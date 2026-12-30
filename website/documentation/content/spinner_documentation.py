from nicegui import ui

from . import doc


@doc.demo(ui.spinner)
def main_demo() -> None:
    with ui.row():
        ui.spinner(size='lg')
        ui.spinner('audio', size='lg', color='green')
        ui.spinner('dots', size='lg', color='red')


@doc.demo('Size, color and thickness', '''
    The `size` is a CSS size like "3em", or one of "xs", "sm", "md", "lg" and "xl".
    The `color` is a Quasar, Tailwind or CSS color.
    With `color=None`, the spinner has the color of the surrounding text.

    The `thickness` only applies to the default spinner.
''')
def size_color_thickness() -> None:
    with ui.row().classes('items-center'):
        ui.spinner(size='sm')
        ui.spinner(size='xl', color='green')
        ui.spinner(size='3em', thickness=10)
        with ui.row().classes('items-center gap-2 text-gray-500'):
            ui.spinner(color=None)
            ui.label('Loading...')


@doc.demo('Types', '''
    The default spinner is the one of shadcn-vue.
    All other types are Quasar's spinners and look like before.

    If the user prefers reduced motion, the default spinner turns more slowly.
''')
def types() -> None:
    with ui.row().classes('items-center'):
        for name in ['default', 'audio', 'ball', 'bars', 'box', 'clock', 'comment', 'cube', 'dots', 'facebook', 'gears',
                     'grid', 'hearts', 'hourglass', 'infinity', 'ios', 'orbit', 'oval', 'pie', 'puff', 'radio', 'rings',
                     'tail']:
            ui.spinner(name, size='lg').tooltip(name)


doc.reference(ui.spinner)
