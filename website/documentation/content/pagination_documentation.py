from sleekpy import ui

from . import doc


@doc.demo(ui.pagination)
def main_demo() -> None:
    p = ui.pagination(1, 5, direction_links=True)
    ui.label().bind_text_from(p, 'value', lambda v: f'Page {v}')


@doc.demo('Many pages', '''
    Set `max-pages` to show only the pages around the current one.
    An ellipsis jumps to the next hidden page.
    Add `boundary-links` to jump to the first and last page.
    Without `max-pages`, all pages are shown and wrap into several lines.
''')
def many_pages() -> None:
    ui.pagination(1, 100, value=50).props('max-pages=7')
    ui.pagination(1, 100, value=50).props('max-pages=5 boundary-links')


@doc.demo('Page input', '''
    With the `input` prop you type the page number instead of clicking it.
    Press Enter or leave the field to go there.
''')
def page_input() -> None:
    ui.pagination(1, 100, direction_links=True).props('input')


@doc.demo('Design', '''
    The current page is an outline button and the other pages are ghost buttons.
    Use `color` for your own color, or `active-color` for the current page only.
    The props `outline`, `unelevated`, `round`, `size` and `gutter` are supported too.
    A custom `ellipsis` slot renders the whole element with Quasar.
''')
def design() -> None:
    ui.pagination(1, 5).props('color=red')
    ui.pagination(1, 5).props('active-color=primary')
    ui.pagination(1, 5).props('outline round gutter=sm')


doc.reference(ui.pagination)
