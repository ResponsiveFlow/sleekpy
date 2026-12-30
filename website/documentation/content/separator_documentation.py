from nicegui import ui

from . import doc


@doc.demo(ui.separator)
def main_demo() -> None:
    ui.label('text above')
    ui.separator()
    ui.label('text below')


@doc.demo('Vertical separator', '''
    Add the "vertical" prop to separate elements of a row.
    The line is as tall as the row.
''')
def vertical() -> None:
    with ui.row():
        ui.label('Home')
        ui.separator().props('vertical')
        ui.label('Docs')
        ui.separator().props('vertical')
        ui.label('About')


@doc.demo('Spacing, inset, size and color', '''
    Quasar's props keep working.
    "spaced" adds a margin around the line and "inset" indents it.
    "size" sets the thickness and "color" takes a color name.
    The default color is the border color of the shadcn theme (CSS variable `--border`).
    "primary" means the primary color of the shadcn theme.
    Classes like `bg-red-500` work as well.
''')
def props() -> None:
    with ui.card().classes('w-64'):
        ui.label('spaced')
        ui.separator().props('spaced')
        ui.label('inset')
        ui.separator().props('inset')
        ui.label('size and color')
        ui.separator().props('size=4px color=primary')
        ui.label('Tailwind class')
        ui.separator().classes('bg-red-500')


doc.reference(ui.separator)
