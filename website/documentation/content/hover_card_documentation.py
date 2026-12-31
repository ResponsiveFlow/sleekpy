from sleekpy import ui

from . import doc


@doc.demo(ui.hover_card)
def hover_card_demo():
    with ui.link('@nicegui', 'https://github.com/zauberzeug/nicegui'):
        with ui.hover_card():
            ui.label('NiceGUI').classes('font-medium')
            ui.label('Create web-based user interfaces with Python.')
            ui.link('Documentation', '/documentation')


@doc.demo('Sides and alignment', '''
    The "side" parameter is the side of the element on which the card appears.
    The "align" parameter moves the card along that side to the "start", "center" or "end".

    The card moves to the opposite side if there is not enough space.
''')
def hover_card_sides_demo():
    with ui.column(align_items='center').classes('w-full'):
        for side in ['top', 'right', 'left', 'bottom']:
            with ui.button(side.title(), variant='outline'):
                with ui.hover_card(side=side).classes('w-32'):
                    ui.label(f'On the {side} side')
    with ui.row().classes('w-full justify-center'):
        for align in ['start', 'center', 'end']:
            with ui.button(align.title(), variant='outline'):
                with ui.hover_card(align=align):
                    ui.label(f'Aligned to the {align}')


@doc.demo('Delays', '''
    The card opens after `open_delay` seconds and closes `close_delay` seconds after the pointer has left.
    The defaults are 0.3 and 0.2 seconds.

    The closing delay gives the pointer the time to move from the element into the card.
    So don't set it to 0 if the card has links or buttons.
''')
def hover_card_delay_demo():
    with ui.row():
        with ui.button('Instant', variant='outline'):
            with ui.hover_card(open_delay=0):
                ui.label('Here I am')
        with ui.button('Patient', variant='outline'):
            with ui.hover_card(open_delay=1, close_delay=1):
                ui.label('I stay a bit longer')


@doc.demo('Profile preview', '''
    A card can hold any element, like an avatar, texts and buttons.
    Use classes to change its width.
''')
def hover_card_profile_demo():
    with ui.link('@ada', '/documentation/hover_card'):
        with ui.hover_card().classes('w-72'):
            with ui.row(wrap=False):
                ui.avatar('person')
                with ui.column().classes('gap-1'):
                    ui.label('Ada Lovelace').classes('font-medium')
                    ui.label('Wrote the first computer program.')
                    ui.label('Joined December 1842').classes('text-xs text-gray-500')
                    ui.button('Follow', on_click=lambda: ui.notify('Following Ada'))


@doc.demo('Open and close from Python', '''
    The "value" property tells whether the card is open.
    You can bind it, or call `open()`, `close()` and `toggle()`.
    A card opened from Python closes when the pointer leaves it, with the Escape key or with a click elsewhere.
''')
def hover_card_value_demo():
    with ui.label('Some element'):
        card = ui.hover_card()
        with card:
            ui.label('Opened from Python')
    ui.button('Open', on_click=card.open)
    ui.label().bind_text_from(card, 'value', lambda value: 'open' if value else 'closed')


doc.text('Hover card, tooltip or popup?', '''
    A `ui.tooltip` is a short text which explains an element.
    You can't move the pointer into it.

    A `ui.hover_card` is a preview with any content, which you can use with the pointer.

    A `ui.popup` opens on click and is meant for editing a value.
    Use it, or a `ui.menu`, for everything users need to reach on every device.
''')

doc.text('Touch devices and keyboard', '''
    There is no hover on touch devices, so the card does not open on tap.
    The element does its normal action.

    With the keyboard, the card opens when the element is focused and closes with the Escape key.
    The Tab key moves on to the next element of the page, not into the card.

    So the card should only hold additional information, which can be reached in another way too.
''')

doc.reference(ui.hover_card)
