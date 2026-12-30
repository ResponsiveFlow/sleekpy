from nicegui import ui

from . import doc


@doc.demo(ui.sheet)
def main_demo() -> None:
    with ui.sheet() as sheet:
        ui.label('Hello world!')
        ui.button('Close', on_click=sheet.close)

    ui.button('Open a sheet', on_click=sheet.open)


@doc.demo('Sides', '''
    A sheet can be placed at each edge of the screen.
    At the left and right it is 384 pixels wide, and at the top and bottom it is as high as its content.
''')
def sides_demo():
    def show(side):
        with ui.sheet(side, value=True) as sheet:
            ui.label(f'This is the {side} side.')
        sheet.on('hide', sheet.delete)

    for side in ['left', 'right', 'top', 'bottom']:
        ui.button(side.capitalize(), variant='outline', on_click=lambda side=side: show(side))


@doc.demo('Form', '''
    This is the typical structure of a sheet: title, text, content and buttons.
    The class `mt-auto` moves the buttons to the bottom.

    An `aria-label` on the sheet is read by screen readers when it opens.
''')
def form_demo():
    with ui.sheet().props('aria-label="Edit profile"') as sheet:
        with ui.column().classes('gap-0'):
            ui.label('Edit profile').classes('text-base font-medium')
            ui.label('Click save when you are done.').classes('opacity-60')
        name = ui.input('Name', value='Ada').classes('w-full')
        ui.input('Email', value='ada@example.com').classes('w-full')
        with ui.column().classes('w-full mt-auto gap-2'):
            ui.button('Save', on_click=lambda: sheet.submit(name.value)).classes('w-full')
            ui.button('Cancel', variant='outline', on_click=sheet.close).classes('w-full')

    async def edit():
        result = await sheet
        ui.notify('Canceled' if result is None else f'Saved {result}')

    ui.button('Edit profile', variant='outline', on_click=edit)


@doc.demo('Swiping', '''
    On a touch screen a sheet is closed by swiping it towards its edge.
    A sheet at the bottom also has a handle, which can be dragged with the mouse, too.

    Use the prop `no-swipe` to turn this off and to remove the handle.
    A sheet with the prop `persistent` can't be swiped away either.
    If an element inside the sheet needs horizontal or vertical gestures itself, give it the prop `data-no-swipe`.
''')
def swipe_demo():
    with ui.sheet('bottom') as sheet:
        ui.label('Drag the handle down to close the sheet.')
    ui.button('With handle', variant='outline', on_click=sheet.open)

    with ui.sheet('bottom').props('no-swipe') as fixed_sheet:
        ui.label('Click outside to close the sheet.')
    ui.button('Without handle', variant='outline', on_click=fixed_sheet.open)


doc.text('Size and other props', '''
    Classes and styles apply to the panel.
    Use classes like `w-[600px]` at the left and right, `h-[50vh]` at the top and bottom, or `max-w-xl` for a narrow sheet at the bottom.

    The props of [`ui.dialog`](dialog) like `persistent`, `seamless` and `transition-duration` work here, too.
''')


doc.reference(ui.sheet)
