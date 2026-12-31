from sleekpy import ui

from . import doc


@doc.demo(ui.toast)
def main_demo() -> None:
    ui.button('Create event', on_click=lambda: ui.toast(
        'Event created',
        description='Sunday, December 3 at 9:00 AM',
    ))


@doc.demo('Types', '''
    The `type` adds an icon.
    Only the icon of an error is colored.
    A "loading" toast shows a spinner and stays open.
''')
def types() -> None:
    ui.button('Default', on_click=lambda: ui.toast('Event created'))
    ui.button('Success', on_click=lambda: ui.toast('Event saved', type='success'))
    ui.button('Info', on_click=lambda: ui.toast('Be there ten minutes early', type='info'))
    ui.button('Warning', on_click=lambda: ui.toast('The room is almost full', type='warning'))
    ui.button('Error', on_click=lambda: ui.toast('The event could not be saved', type='error'))
    ui.button('Loading', on_click=lambda: ui.toast('Saving...', type='loading', timeout=10))


@doc.demo('Action', '''
    `action` adds a button and `on_action` is its handler.
    A click on the button closes the toast.
    Toasts at the same position are stacked.
    Hover the stack, or focus it with the Tab key, to expand it.
    This also pauses the timeouts.
    Swipe a toast to the edge of the screen to dismiss it, or press Escape while it is focused.
''')
def action() -> None:
    ui.button('Delete file', on_click=lambda: ui.toast(
        'File deleted',
        action='Undo',
        on_action=lambda: ui.toast('File restored', type='success'),
    ))


@doc.demo('Updating a toast', '''
    The toast is an element with the properties `title`, `description`, `type`, `action`, `timeout`,
    `position` and `close_button`.
    Changing the title, description, type or timeout restarts the timeout.
    A "loading" toast without `timeout` gets the default of 5 seconds as soon as its type changes.
    Call `dismiss()` to close a toast from Python.
''')
def updating() -> None:
    import asyncio

    async def upload():
        toast = ui.toast('Uploading...', type='loading')
        await asyncio.sleep(2)
        toast.title = 'Upload complete'
        toast.description = '3 files were saved.'
        toast.type = 'success'

    ui.button('Upload', on_click=upload)


@doc.demo('Positions', '''
    A toast appears at the bottom right by default.
    Each position has its own stack.
''')
def positions() -> None:
    with ui.grid(columns=3):
        for position in ['top-left', 'top', 'top-right', 'bottom-left', 'bottom', 'bottom-right']:
            ui.button(position, on_click=lambda _, position=position: ui.toast(position, position=position))


@doc.demo('Toast or notify?', '''
    Use [`ui.notify`](notify) for a simple message.
    It works like in the original NiceGUI, is centered at the bottom by default
    and accepts all options of Quasar's Notify.

    Use `ui.toast` for a title with a description or an action.
    Its toasts are stacked and can be swiped away.
''')
def comparison() -> None:
    ui.button('Notify', on_click=lambda: ui.notify('Saved', type='positive'))
    ui.button('Toast', on_click=lambda: ui.toast('Saved', description='All changes are stored.', type='success'))


doc.reference(ui.toast)
