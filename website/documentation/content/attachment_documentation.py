from nicegui import ui

from . import doc


@doc.demo(ui.attachment)
def main_demo() -> None:
    with ui.attachment('report.pdf', description='PDF · 2.4 MB'):
        ui.button(icon='close', variant='ghost', size='icon-xs',
                  on_click=lambda: ui.notify('Remove')).props('aria-label="Remove report.pdf"')


@doc.demo('States', '''
    The `state` shows how far an upload is.
    "idle" has a dashed border, "uploading" and "processing" show a spinner and a shimmering title,
    "error" shows a warning icon, and "done" (default) shows the file icon.
    The state is also announced by screen readers.
    With "reduced motion" turned on, the title does not shimmer and the spinner turns slowly.
''')
def states() -> None:
    with ui.column():
        ui.attachment('design.fig', description='Ready to upload', state='idle')
        ui.attachment('video.mp4', description='Uploading · 64%', state='uploading')
        ui.attachment('data.csv', description='Checking the rows', state='processing')
        ui.attachment('backup.zip', description='Upload failed', state='error')
        ui.attachment('notes.txt', description='12 kB', state='done')


@doc.demo('Images and orientation', '''
    `image` is the URL or local path of an image which is shown instead of the icon.
    `orientation="vertical"` puts the image on top.
    Like for `ui.image`, you can change the image with `set_source`.
    Use a "secondary" button for actions on top of an image, so that they are always visible.

    Note that a local path makes the file available to the browser.
    Do not pass paths which come from a user.
''')
def images() -> None:
    with ui.row():
        with ui.attachment('mountains.jpg', description='640 × 360', image='https://picsum.photos/id/29/640/360',
                           orientation='vertical'):
            ui.button(icon='close', variant='secondary', size='icon-xs') \
                .props('aria-label="Remove mountains.jpg"')
        ui.attachment('logo.png', description='Local file', image='website/static/logo_square.png')


@doc.demo('Sizes and icons', '''
    The `size` is "default", "sm" or "xs".
    The `icon` can be any icon of `ui.icon`.
''')
def sizes() -> None:
    with ui.column():
        ui.attachment('song.mp3', description='3.1 MB', icon='music_note')
        ui.attachment('song.mp3', description='3.1 MB', icon='music_note', size='sm')
        ui.attachment('song.mp3', description='3.1 MB', icon='music_note', size='xs')


@doc.demo('Actions and clicks', '''
    Children of the attachment are its actions.
    Use an ordinary `ui.button` with `variant='ghost'` and `size='icon-xs'`
    and give an icon button an `aria-label`.

    With `on_click` the whole card becomes a button, which can also be used with the keyboard.
    A click on an action does not click the card.
''')
def actions() -> None:
    with ui.attachment('invoice.pdf', description='Click to preview',
                       on_click=lambda: ui.notify('Preview invoice.pdf')):
        ui.button(icon='download', variant='ghost', size='icon-xs',
                  on_click=lambda: ui.notify('Download')).props('aria-label="Download invoice.pdf"')
        ui.button(icon='close', variant='ghost', size='icon-xs',
                  on_click=lambda: ui.notify('Remove')).props('aria-label="Remove invoice.pdf"')


@doc.demo('With ui.upload', '''
    `title`, `description` and `state` can be changed at any time.
    Here an attachment follows the file which is chosen in `ui.upload`.
    It starts as "uploading", is "processing" while the server works on the file, and finally is "done".
    A file which is larger than 1 MB is rejected.

    `ui.upload` itself still looks like Quasar.
''')
def with_upload() -> None:
    import asyncio

    from nicegui import events

    pending = []

    def add_remove_button(attachment: ui.attachment) -> None:
        with attachment:
            button = ui.button(icon='close', variant='ghost', size='icon-xs', on_click=attachment.delete)
            button.props['aria-label'] = f'Remove {attachment.title}'

    def begin() -> None:
        with files:
            pending.append(ui.attachment('Uploading file', state='uploading'))

    async def finish(e: events.UploadEventArguments) -> None:
        attachment = pending.pop(0)
        attachment.title = e.file.name
        attachment.state = 'processing'
        await asyncio.sleep(1)  # e.g. scan or convert the file
        attachment.description = f'{e.file.size() / 1000:.1f} kB'
        attachment.state = 'done'
        add_remove_button(attachment)
        upload.reset()

    def reject() -> None:
        with files:
            add_remove_button(ui.attachment('File rejected', description='The limit is 1 MB.', state='error'))

    upload = ui.upload(auto_upload=True, max_file_size=1_000_000,
                       on_begin_upload=begin, on_upload=finish, on_rejected=reject)
    files = ui.column()


@doc.demo('Group', '''
    To show many attachments in one row which scrolls horizontally,
    use a `ui.row` which does not wrap.
    The classes `snap-x` and `snap-start` let the row stop at the start of a card.
''')
def group() -> None:
    with ui.row(wrap=False).classes('w-80 overflow-x-auto snap-x p-1 gap-3'):
        for i in range(1, 6):
            ui.attachment(f'photo-{i}.jpg', description='1.2 MB', icon='image').classes('snap-start')


doc.reference(ui.attachment)
