from nicegui import ui

from . import doc


@doc.demo(ui.breadcrumb)
def main_demo() -> None:
    with ui.breadcrumb():
        ui.breadcrumb_item('Home', '/')
        ui.breadcrumb_item('Documentation', '/documentation')
        ui.breadcrumb_item('Breadcrumb')


@doc.demo('Separator', '''
    The separator is an icon name or a short text.
    Values of at least two characters which consist only of lowercase letters, digits and underscores are icon names.
    Everything else is shown as text.
''')
def separator_demo():
    for separator in ['/', '•', 'arrow_forward']:
        with ui.breadcrumb(separator=separator):
            ui.breadcrumb_item('Home', '/')
            ui.breadcrumb_item('Documentation', '/documentation')
            ui.breadcrumb_item('Breadcrumb')


@doc.demo('Icons', '''
    An item can have an icon.
    For an item without text set an `aria-label`, which is read by screen readers.
''')
def icon_demo():
    with ui.breadcrumb():
        ui.breadcrumb_item(icon='home', target='/').props('aria-label=Home')
        ui.breadcrumb_item('Documentation', '/documentation', icon='menu_book')
        ui.breadcrumb_item('Breadcrumb', icon='description')


@doc.demo('Click handlers', '''
    With `on_click` and without a `target` an item is a button which looks like a link.
    An item without both is the current page and can't be clicked.
''')
def on_click_demo():
    def show(folder: str) -> None:
        path.clear()
        with path:
            if folder:
                ui.breadcrumb_item('Files', on_click=lambda: show(''))
                ui.breadcrumb_item(folder)
            else:
                ui.breadcrumb_item('Files')
        content.set_text(f'Folder: {folder or "Files"}')

    path = ui.breadcrumb()
    content = ui.label()
    ui.button('Open "Photos"', variant='outline', on_click=lambda: show('Photos'))
    show('')


@doc.demo('Collapsed items', '''
    To shorten a long path, put a `ui.menu` into an item with the icon "more_horiz".
    Such an item is a button, and screen readers call it "More" unless you set another `aria-label`.
''')
def collapsed_demo():
    with ui.breadcrumb():
        ui.breadcrumb_item('Home', '/')
        with ui.breadcrumb_item(icon='more_horiz'):
            with ui.menu():
                ui.menu_item('Documentation', lambda: ui.navigate.to('/documentation'))
                ui.menu_item('Page Layout', lambda: ui.navigate.to('/documentation/section_page_layout'))
        ui.breadcrumb_item('Breadcrumb')


doc.text('Styling', '''
    Separators appear between the visible items, also when items are added, removed, moved or hidden with `set_visibility`.
    Items which are hidden with responsive classes like `max-sm:hidden` are not taken into account, so their separator can remain.

    Classes like `text-lg` or `text-blue-600` on the breadcrumb change all links and separators.
    The current page keeps the text color of the theme, unless you set a color on its item.
''')


doc.reference(ui.breadcrumb, title='Reference for ui.breadcrumb')
doc.reference(ui.breadcrumb_item, title='Reference for ui.breadcrumb_item')
