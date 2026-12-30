from nicegui import ui

from . import doc


@doc.demo(ui.card)
def main_demo() -> None:
    with ui.card().tight():
        ui.image('https://nicegui.io/images/hikers/640/360')
        with ui.card_section():
            ui.label('Lorem ipsum dolor sit amet, consectetur adipiscing elit, ...')


@doc.demo('Sections and actions', '''
    Use `ui.card_section` for the content of a tight card and `ui.card_actions` for its buttons.
    Both have their own padding.

    The "align" prop of `ui.card_actions` accepts "left", "center", "right", "between", "around", "evenly" and "stretch".
    The "vertical" prop puts the buttons below each other.
    The "horizontal" prop of `ui.card_section` puts its content side by side, like an image next to a text.
''')
def sections_and_actions() -> None:
    with ui.card().tight():
        with ui.card_section():
            ui.label('Delete project').classes('font-semibold')
            ui.label('This action cannot be undone.')
        with ui.card_actions().props('align=right').classes('w-full'):
            ui.button('Cancel', variant='outline')
            ui.button('Delete', variant='destructive')


@doc.demo('Card without shadow', '''
    Cards have a thin outline and a subtle shadow.
    You can remove both by adding the `no-shadow` class or the "flat" prop.
    The following demo shows a 1 pixel wide border instead.
    You can add it with classes or with the "bordered" prop.

    The "square" prop removes the rounded corners.
''')
def card_without_shadow() -> None:
    with ui.card().classes('no-shadow border border-gray-200'):
        ui.label('See, no shadow!')

    with ui.card().props('flat bordered'):
        ui.label('Also no shadow!')


@doc.demo('Colors', '''
    The colors come from the CSS variables `--card`, `--card-foreground` and `--border`.
    Change them for all cards with a [custom theme](shadcn_style#custom_theme),
    or use classes to change a single card.
    A border added with the `border` class replaces the outline.
''')
def colors() -> None:
    with ui.card().classes('bg-blue-100 text-blue-900 border border-blue-300'):
        ui.label('A blue card')


@doc.demo('Tight card layout', '''
    By default, cards have a padding.
    You can remove the padding and gaps between nested elements by using the `tight` method.
    This also hides outer borders and shadows of nested elements.
''')
def custom_context_menu() -> None:
    rows = [{'age': '16'}, {'age': '18'}, {'age': '21'}]

    with ui.row():
        with ui.card():
            ui.table(rows=rows).props('flat bordered')

        with ui.card().tight():
            ui.table(rows=rows).props('flat bordered')


doc.reference(ui.card)
