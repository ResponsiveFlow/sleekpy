from nicegui import ui

from . import doc


@doc.demo(ui.marker)
def main_demo() -> None:
    ui.marker('Today', variant='separator')
    ui.marker('Explored 4 files', icon='search')
    ui.marker('Conversation saved', variant='border', icon='check')


@doc.demo('Status', '''
    A marker can contain elements like a spinner.
    Add the prop "role=status" so that screen readers announce the status.

    Note that `ui.marker` has nothing to do with the [test markers](element_filter) set with `.mark()`.
''')
def status() -> None:
    with ui.marker().props('role=status'):
        ui.spinner(size='1em')
        ui.label('Thinking...')


@doc.demo('Links', '''
    Add a `ui.link` as a child to link to another page.
    The icon is hidden from screen readers.
    A marker with an icon only needs an "aria-label".
''')
def links() -> None:
    with ui.marker(icon='description'):
        ui.link('Open the report', 'https://nicegui.io')
    ui.marker(icon='sync').props('aria-label=Synced')


doc.reference(ui.marker)
