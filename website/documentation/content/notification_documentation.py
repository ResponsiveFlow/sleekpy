from nicegui import ui

from . import doc


@doc.demo(ui.notification)
def main_demo() -> None:
    import asyncio

    async def compute():
        n = ui.notification(timeout=None)
        for i in range(10):
            n.message = f'Computing {i/10:.0%}'
            n.spinner = True
            await asyncio.sleep(0.2)
        n.message = 'Done!'
        n.spinner = False
        await asyncio.sleep(1)
        n.dismiss()

    ui.button('Compute', on_click=compute)


@doc.demo('Updating type and color', '''
    You can change the type while the notification is visible, for example when a task has finished.
    The type adds a colored icon. Set `color` to fill the whole notification instead.
''')
def update_type() -> None:
    import asyncio

    async def upload():
        n = ui.notification('Uploading...', spinner=True, timeout=None)
        await asyncio.sleep(2)
        n.message = 'Upload complete'
        n.spinner = False
        n.type = 'positive'
        n.timeout = 3

    ui.button('Upload', on_click=upload)


doc.reference(ui.notification)
