from nicegui import ui

from . import doc


@doc.demo(ui.dropdown_button)
def main_demo() -> None:
    with ui.dropdown_button('Open me!', auto_close=True):
        ui.item('Item 1', on_click=lambda: ui.notify('You clicked item 1'))
        ui.item('Item 2', on_click=lambda: ui.notify('You clicked item 2'))


@doc.demo('Custom elements inside dropdown button', '''
    You can put any elements inside a dropdown button.
    Here is a demo with a few switches.
''')
def custom_dropdown_button() -> None:
    with ui.dropdown_button('Settings', icon='settings', split=True):
        with ui.row().classes('p-4 items-center'):
            ui.icon('volume_up', size='sm')
            ui.switch().props('color=negative')
            ui.separator().props('vertical')
            ui.icon('mic', size='sm')
            ui.switch().props('color=negative')


@doc.demo('Variants and sizes', '''
    The parameters `variant` and `size` work like those of [`ui.button`](button#variants).
''')
def variants() -> None:
    with ui.row(align_items='center'):
        with ui.dropdown_button('Outline', variant='outline', auto_close=True):
            ui.item('Rename', on_click=lambda: ui.notify('Rename'))
            ui.item('Duplicate', on_click=lambda: ui.notify('Duplicate'))
        with ui.dropdown_button('Split', variant='secondary', size='sm', split=True,
                                on_click=lambda: ui.notify('Saved')):
            ui.item('Save as ...', on_click=lambda: ui.notify('Save as ...'))


doc.reference(ui.dropdown_button)
