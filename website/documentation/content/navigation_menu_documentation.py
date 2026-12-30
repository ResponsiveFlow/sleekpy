from nicegui import ui

from . import doc


@doc.demo(ui.navigation_menu)
def navigation_menu_demo() -> None:
    with ui.navigation_menu():
        with ui.navigation_menu_item('Components'):
            with ui.element('div').classes('grid grid-cols-2 gap-1 w-96'):
                ui.navigation_menu_link('Button', '/documentation/button', description='Trigger an action.')
                ui.navigation_menu_link('Card', '/documentation/card', description='Group related content.')
                ui.navigation_menu_link('Dialog', '/documentation/dialog', description='Ask before you go on.')
                ui.navigation_menu_link('Input', '/documentation/input', description='Type some text.')
        ui.navigation_menu_item('Docs', '/documentation')
        ui.navigation_menu_item('GitHub', 'https://github.com/zauberzeug/nicegui', new_tab=True)


@doc.demo('Panel content', '''
    A panel can hold any element.
    Without a layout element, its links are stacked.
    Use the "content-class" prop to set the width of the panel.
''')
def navigation_menu_content_demo() -> None:
    with ui.navigation_menu():
        with ui.navigation_menu_item('Help').props('content-class=w-64'):
            ui.navigation_menu_link('Introduction', '/documentation', description='Start here.')
            ui.navigation_menu_link('Examples', 'https://github.com/zauberzeug/nicegui/tree/main/examples')
            ui.separator()
            ui.button('Ask a question', on_click=lambda: ui.notify('Ask away!')).classes('w-full')


@doc.demo('Active links', '''
    Use `active=True` to mark the current page or section.
    Screen readers announce it as the current page.
''')
def navigation_menu_active_demo() -> None:
    with ui.navigation_menu():
        ui.navigation_menu_item('Navigation menu', '/documentation/navigation_menu', active=True)
        ui.navigation_menu_item('Menubar', '/documentation/menubar')
        with ui.navigation_menu_item('More'):
            ui.navigation_menu_link('Menu', '/documentation/menu', active=True)
            ui.navigation_menu_link('Breadcrumb', '/documentation/breadcrumb')


doc.text('Mouse, keyboard and touch', '''
    A panel opens when the pointer rests on its item, or with a click or tap.
    It closes when the pointer leaves, with the Escape key, with a click elsewhere or after following a link.
    The props "open-delay" and "close-delay" of an item change the delays in seconds.

    With the keyboard, Enter, Space and the down arrow open a panel.
    The Tab key moves through the panel and then on to the next item.
    The arrow keys move between the items of the bar and between the links of a panel.
''')

doc.reference(ui.navigation_menu, title='Reference for ui.navigation_menu')
doc.reference(ui.navigation_menu_item, title='Reference for ui.navigation_menu_item')
doc.reference(ui.navigation_menu_link, title='Reference for ui.navigation_menu_link')
