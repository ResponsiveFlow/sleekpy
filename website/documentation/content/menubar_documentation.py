from sleekpy import ui

from . import doc


@doc.demo(ui.menubar)
def menubar_demo() -> None:
    with ui.menubar():
        with ui.menubar_menu('File'):
            ui.menu_item('New tab', lambda: ui.notify('New tab'))
            ui.menu_item('New window', lambda: ui.notify('New window'))
            ui.separator()
            ui.menu_item('Print', lambda: ui.notify('Print'))
        with ui.menubar_menu('Edit'):
            ui.menu_item('Undo', lambda: ui.notify('Undo'))
            ui.menu_item('Redo', lambda: ui.notify('Redo'))
        with ui.menubar_menu('Help'):
            ui.menu_item('About', lambda: ui.notify('About'))


@doc.demo('Checkboxes, radio buttons and sub-menus', '''
    A menubar menu is a [`ui.menu`](menu).
    So it can contain checkboxes, radio buttons, sub-menus and other elements.
    Add a padding to elements which are not menu items.
''')
def menubar_content_demo() -> None:
    with ui.menubar():
        with ui.menubar_menu('View'):
            ui.checkbox('Show toolbar', value=True).classes('px-2 py-1')
            ui.separator()
            ui.radio(['List', 'Grid'], value='List').classes('px-2 py-1')
        with ui.menubar_menu('Share'):
            ui.menu_item('Copy link', lambda: ui.notify('Link copied'))
            with ui.menu_item('Send to', auto_close=False):
                with ui.item_section().props('side'):
                    ui.icon('chevron_right')
                with ui.menu().props('anchor="top end" self="top start" auto-close'):
                    ui.menu_item('Email', lambda: ui.notify('Email'))
                    ui.menu_item('Messages', lambda: ui.notify('Messages'))


@doc.demo('Open state, disabled menus and width', '''
    The value of a menubar menu tells whether it is open.
    `open()` and `close()` work as for `ui.menu`, and `disable()` disables the name in the bar.

    Classes and styles apply to the name in the bar.
    Use the "content-class" or "content-style" prop to change the menu.
''')
def menubar_value_demo() -> None:
    with ui.menubar():
        with ui.menubar_menu('Project').classes('font-bold').props('content-class=w-48') as project:
            ui.menu_item('Settings')
        with ui.menubar_menu('Admin') as admin:
            ui.menu_item('Users')
    admin.disable()
    ui.label().bind_text_from(project, 'value', lambda value: 'open' if value else 'closed')


doc.text('Mouse and keyboard', '''
    A click on a name opens its menu.
    While a menu is open, pointing at another name opens that menu.

    The Tab key focuses the bar once.
    The left and right arrow keys, Home and End move between the menus.
    Enter, Space and the down arrow open a menu, and the up arrow opens it at the last item.
    Escape closes the menu and goes back to its name.

    The keys inside a menu are those of [`ui.menu`](menu).
    A shortcut shown in an item is only a hint.
    Use [`ui.keyboard`](keyboard) to react to the keys.
''')

doc.reference(ui.menubar, title='Reference for ui.menubar')
doc.reference(ui.menubar_menu, title='Reference for ui.menubar_menu')
