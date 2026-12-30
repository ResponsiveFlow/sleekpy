from nicegui import ui

from . import doc


@doc.demo(ui.popup)
def main_demo() -> None:
    from nicegui import app

    app.storage.client['name'] = 'NiceGUI User'

    with ui.label().bind_text_from(app.storage.client, 'name').classes('cursor-pointer'):
        with ui.popup() as popup:
            ui.input().props('autofocus') \
                .bind_value(app.storage.client, 'name') \
                .on('keydown.enter', popup.close)


@doc.demo('Popover with a form', '''
    `ui.popup` is NiceGUI's counterpart of the popover of shadcn.
    Place it inside a button to get a popover trigger.
    Add a title, a description and any other elements.

    The popup is 18rem wide.
    It grows with wider content.
    A single card, picker or table decides the width itself.
    Use a class like "w-96" to set another width.
''')
def popover_with_form() -> None:
    with ui.button('Dimensions').props('variant=outline'):
        with ui.popup() as popup:
            with ui.column().classes('gap-0.5'):
                ui.label('Dimensions').classes('font-medium')
                ui.label('Set the dimensions for the layer.').classes('text-gray-500')
            width = ui.input('Width', value='100%').classes('w-full')
            height = ui.input('Height', value='25px').classes('w-full')

            def save() -> None:
                ui.notify(f'{width.value} x {height.value}')
                popup.close()
            ui.button('Save', on_click=save)


@doc.demo('Placement', '''
    The popup opens below its parent element and is aligned with its start.
    The "anchor" prop is a point of the parent, and the "self" prop is the point of the popup which is put there.
    The popup keeps a distance of 4 pixels to its parent.

    - below, centered (like shadcn): `anchor="bottom middle" self="top middle"`
    - below, aligned at the end: `anchor="bottom end" self="top end"`
    - above: `anchor="top middle" self="bottom middle"`
    - right: `anchor="center right" self="center left"`
    - left: `anchor="center left" self="center right"`

    Use the "offset" prop for another distance.
''')
def placement() -> None:
    for name, props in [
        ('Top', 'anchor="top middle" self="bottom middle"'),
        ('Bottom', 'anchor="bottom middle" self="top middle"'),
        ('Right', 'anchor="center right" self="center left"'),
    ]:
        with ui.button(name).props('variant=outline'):
            with ui.popup().props(props).classes('w-48'):
                ui.label(f'{name} of the button')


@doc.demo('Open from Python', '''
    Use `open`, `close` and `toggle` to control the popup from Python.
    The "no-parent-event" prop keeps a click on the parent from opening it.
''')
def open_from_python() -> None:
    with ui.row().classes('items-center'):
        with ui.label('Status: draft'):
            with ui.popup().props('no-parent-event') as popup:
                ui.label('Your changes are not published yet.')
                ui.button('Close', on_click=popup.close).props('variant=outline')
        ui.button('Explain', on_click=popup.open)


doc.text('Popup or menu', '''
    Use `ui.popup` as a popover for text, forms and pickers.
    Use [`ui.menu`](menu) for a list of actions.

    A `ui.card`, `ui.date`, `ui.time`, color picker or `ui.table` which is the only element of a popup
    has no second frame around it.
''')

doc.text('Small screens', '''
    If the window is narrower or lower than 450 pixels, the popup is a dialog in the middle of the screen.
    Set the "breakpoint" prop to change this size.
    The "anchor", "self" and "offset" props have no effect on the dialog.
    Classes and styles of the popup apply to its box in both forms.
    If a card, picker or table is the only element of the popup, style this element instead.
''')

doc.text('Keyboard', '''
    Make the parent a button, so that it can be reached with the Tab key and opened with Enter or Space.
    The focus moves into the popup.
    Escape closes it, and the focus returns to the button.
''')

doc.reference(ui.popup)
