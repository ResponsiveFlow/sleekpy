from sleekpy import ui

from . import doc


@doc.demo(ui.banner)
def main_demo() -> None:
    with ui.banner('Version 2 is out.', icon='campaign'):
        ui.link('Read more', '/documentation')


@doc.demo('Variants', '''
    Use "default" for the primary color, "secondary" for a muted background and "outline" for a line below the banner.
''')
def variants() -> None:
    ui.banner('Default')
    ui.banner('Secondary', variant='secondary')
    ui.banner('Outline', variant='outline')


@doc.demo('Closing', '''
    With `closable=True`, a button hides the banner.
    Use `on_close` to remember the choice, e.g. in `app.storage.user`.
''')
def closing() -> None:
    ui.banner('We use this space for news.', variant='secondary', closable=True,
              on_close=lambda: ui.toast('Closed'))


doc.reference(ui.banner)
