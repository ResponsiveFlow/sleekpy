from sleekpy import ui

from . import doc


@doc.demo(ui.card)
def main_demo() -> None:
    with ui.card().tight():
        ui.image('https://nicegui.io/images/hikers/640/360')
        with ui.card_section():
            ui.label('Lorem ipsum dolor sit amet, consectetur adipiscing elit, ...')


@doc.demo('Sections and actions', '''
    Use `ui.card_section` for the content of a tight card and `ui.card_actions` for its buttons.
    At the end of a card the actions are a gray band from edge to edge.
    Add the class `bg-transparent` to remove it.

    The "align" prop of `ui.card_actions` accepts "left", "center", "right", "between", "around", "evenly" and "stretch".
    The "vertical" prop puts the buttons below each other.
    The "horizontal" prop of `ui.card_section` puts its content side by side, like an image next to a text.
''')
def sections_and_actions() -> None:
    with ui.card().tight():
        with ui.card_section():
            ui.label('Delete project').classes('font-semibold')
            ui.label('This action cannot be undone.')
        with ui.card_actions().props('align=right'):
            ui.button('Cancel', variant='outline')
            ui.button('Delete', variant='destructive')


@doc.demo('Login form', '''
    With the "vertical" prop the buttons are as wide as the card.
''')
def login_form() -> None:
    with ui.card().classes('w-full max-w-sm items-stretch'):
        with ui.column().classes('gap-1'):
            ui.label('Login to your account').classes('text-base font-medium')
            ui.label('Enter your email below').classes('text-sm opacity-60')
        ui.input('Email', placeholder='m@example.com')
        ui.input('Password', password=True)
        with ui.card_actions().props('vertical'):
            ui.button('Login')
            ui.button('Login with Google', variant='outline')


@doc.demo('Outline and shadow', '''
    Cards have a thin outline and no shadow. You can add one with classes like `shadow-md`.

    The `no-shadow` class and the "flat" prop remove the outline.
    The following demo also shows cards with a 1 pixel wide border instead.
    You can add it with classes or with the "bordered" prop.

    The "square" prop removes the rounded corners.
''')
def card_without_shadow() -> None:
    with ui.card().classes('shadow-md'):
        ui.label('With shadow')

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
