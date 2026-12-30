from nicegui import ui

from . import doc


@doc.demo(ui.dialog)
def main_demo() -> None:
    with ui.dialog() as dialog, ui.card():
        ui.label('Hello world!')
        ui.button('Close', on_click=dialog.close)

    ui.button('Open a dialog', on_click=dialog.open)


@doc.demo('Title, text and actions', '''
    This is the typical structure of a dialog in *shadcn* style.
    There is no built-in close button, but you can add one with `ui.button`.
    Give it an `aria-label`, because screen readers can't derive a name from the icon.

    An `aria-label` on the dialog itself is read when it opens.
''')
def structure_demo():
    with ui.dialog().props('aria-label="Rename project"') as dialog, ui.card().classes('w-96'):
        with ui.row().classes('w-full items-center justify-between'):
            ui.label('Rename project').classes('text-lg font-semibold')
            ui.button(icon='close', variant='ghost', size='icon-sm', on_click=dialog.close) \
                .props('aria-label=Close')
        ui.label('The new name is visible to all members.').classes('text-sm opacity-70')
        name = ui.input('Name', value='My project').classes('w-full')
        with ui.row().classes('w-full justify-end gap-2'):
            ui.button('Cancel', variant='outline', on_click=dialog.close)
            ui.button('Save', on_click=lambda: (dialog.close(), ui.notify(name.value)))

    ui.button('Rename', variant='outline', on_click=dialog.open)


@doc.demo('Awaitable dialog', '''
    Dialogs can be awaited.
    Use the `submit` method to close the dialog and return a result.
    Canceling the dialog by clicking in the background or pressing the escape key yields `None`.
''')
def async_dialog_demo():
    with ui.dialog() as dialog, ui.card():
        ui.label('Are you sure?')
        with ui.row():
            ui.button('Yes', on_click=lambda: dialog.submit('Yes'))
            ui.button('No', on_click=lambda: dialog.submit('No'))

    async def show():
        result = await dialog
        ui.notify(f'You chose {result}')

    ui.button('Await a dialog', on_click=show)


@doc.demo('Confirming a destructive action', '''
    Await a dialog before you delete something.
    The result is `None` if the dialog is canceled, so nothing happens by accident.

    With the `persistent` prop the user has to choose one of the buttons.
    The role "alertdialog" tells screen readers that the dialog needs an answer.
''')
def destructive_demo():
    with ui.dialog().props('persistent role=alertdialog aria-label="Delete file?"') as dialog, \
            ui.card().classes('w-96'):
        ui.label('Delete file?').classes('text-lg font-semibold')
        ui.label('This action cannot be undone.').classes('text-sm opacity-70')
        with ui.row().classes('w-full justify-end gap-2'):
            ui.button('Cancel', variant='outline', on_click=dialog.close)
            ui.button('Delete', variant='destructive', on_click=lambda: dialog.submit(True))

    async def delete():
        if await dialog:
            ui.notify('File deleted')

    ui.button('Delete file', variant='destructive', on_click=delete)


@doc.demo('Replacing content', '''
    The content of a dialog can be changed.
''')
def replace_content():
    def replace():
        with dialog.clear(), ui.card().classes('w-64 h-64'):
            ui.label('New Content')
        dialog.open()

    with ui.dialog() as dialog, ui.card():
        ui.label('Hello world!')

    ui.button('Open', on_click=dialog.open)
    ui.button('Replace', on_click=replace)


@doc.demo('Events', '''
    Dialogs emit events when they are opened or closed.
    See the [Quasar documentation](https://quasar.dev/vue-components/dialog) for more information.
''')
def events():
    with ui.dialog().props('backdrop-filter="blur(8px) brightness(40%)"') as dialog:
        ui.label('Press ESC to close').classes('text-3xl text-white')

    dialog.on('show', lambda: ui.notify('Dialog opened'))
    dialog.on('hide', lambda: ui.notify('Dialog closed'))
    dialog.on('escape-key', lambda: ui.notify('ESC pressed'))
    ui.button('Open', on_click=dialog.open)


doc.text('Size, position and animation', '''
    A dialog is as wide as its content, but not wider than 560 pixels on large screens.
    Use classes like `w-96` or `w-[800px] max-w-none` on the card to change its width.

    These props of Quasar's QDialog are often useful:

    | Prop                                 | Effect                                                                    |
    | ------------------------------------ | ------------------------------------------------------------------------- |
    | `persistent`                         | clicking the background or pressing ESC does not close the dialog         |
    | `maximized`                          | the dialog fills the entire screen                                        |
    | `full-width`, `full-height`          | the dialog uses the available width or height                             |
    | `position`                           | places the dialog at an edge: "top", "bottom", "left" or "right"          |
    | `seamless`                           | there is no backdrop and the page behind the dialog remains usable        |
    | `backdrop-filter`                    | a CSS filter for the page behind the dialog, e.g. "blur(8px)"             |
    | `transition-show`, `transition-hide` | the name of a [Quasar transition](https://quasar.dev/options/transitions) |
    | `transition-duration`                | the duration of the animation in milliseconds (default: 200)              |

    If the user prefers reduced motion, the dialog only fades in and out, unless you have chosen a transition yourself.

    Only a `ui.card` directly inside the dialog gets the *shadcn* look.
    Other content like an image is shown without a frame.
''')


doc.reference(ui.dialog)
