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
    By default the banner is back when the page is loaded again.
    Set `remember` to a number of days to keep it away for longer, or to "session" until the browser tab is closed.
    The browser remembers the text, so a banner with other news is shown nevertheless.
''')
def closing() -> None:
    ui.banner('We use this space for news.', variant='secondary', closable=True, remember=7,
              on_close=lambda: ui.toast('Closed'))


@doc.demo('Position', '''
    With `position='top'` or `position='bottom'`, the banner is the first or last thing on the page.
    Add `sticky=True` to keep it in view while the page scrolls.
    With `position='left'` or `position='right'`, it is vertical and always stays in view.
    A banner in view keeps clear of the header, the footer and the drawers, and the page makes room for it.
''')
def position() -> None:
    # ui.banner('This stays at the bottom of the window.', position='bottom', sticky=True)
    ui.banner('This stays at the bottom of the window.')  # HIDE


doc.reference(ui.banner)
