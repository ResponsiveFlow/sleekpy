from nicegui import ui

from . import doc


@doc.demo(ui.menu)
def main_demo() -> None:
    with ui.row().classes('w-full items-center'):
        result = ui.label().classes('mr-auto')
        with ui.button(icon='menu'):
            with ui.menu() as menu:
                ui.menu_item('Menu item 1', lambda: result.set_text('Selected item 1'))
                ui.menu_item('Menu item 2', lambda: result.set_text('Selected item 2'))
                ui.menu_item('Menu item 3 (keep open)',
                             lambda: result.set_text('Selected item 3'), auto_close=False)
                ui.separator()
                ui.menu_item('Close', menu.close)


@doc.demo('Destructive items', '''
    Use `variant='destructive'` for actions like deleting data.
    The text, the icon and the highlight of the item are red.
''')
def destructive_items() -> None:
    with ui.button('Project'):
        with ui.menu():
            ui.menu_item('Rename')
            ui.menu_item('Duplicate')
            ui.separator()
            ui.menu_item('Delete', variant='destructive', on_click=lambda: ui.notify('Deleted'))


@doc.demo('Icons and shortcuts', '''
    Leave the text of the menu item empty and add your own [item sections](list) to show icons or additional text.
    Use the "avatar" prop for content on the left and the "side" prop for content on the right.
    An item label with the "header" prop is a heading.
    The props "active" and "disable" change the state of an item.

    The text of a shortcut is only a hint. Use [`ui.keyboard`](keyboard) to react to the keys.
''')
def icons_and_shortcuts() -> None:
    with ui.button('Account'):
        with ui.menu():
            ui.item_label('My account').props('header')
            with ui.menu_item(on_click=lambda: ui.notify('Profile')):
                with ui.item_section().props('avatar'):
                    ui.icon('person')
                ui.item_section('Profile')
                with ui.item_section().props('side'):
                    ui.label('Ctrl+P').classes('text-xs')
            with ui.menu_item().props('active'):
                with ui.item_section().props('avatar'):
                    ui.icon('settings')
                ui.item_section('Settings')
            with ui.menu_item().props('disable'):
                with ui.item_section().props('avatar'):
                    ui.icon('group')
                ui.item_section('Team')


@doc.demo('Client-side auto-close', '''
    Use the `auto-close` prop to automatically close the menu on any click event directly without a server round-trip.
''')
def auto_close():
    with ui.button(icon='menu'):
        with ui.menu().props('auto-close'):
            toggle = ui.toggle(['fastfood', 'cake', 'icecream'], value='fastfood')
    ui.icon('', size='md').bind_name_from(toggle, 'value')


@doc.demo('Menu with sub-menus', '''
    You can use a `ui.menu` nested inside a `ui.menu_item` to create nested sub-menus.
    The "anchor" and "self" props can be used to position the sub-menu.
    Make sure to disable `auto-close` on the corresponding menu item to keep the menu open while navigating the sub-menu.
''')
def submenus():
    with ui.button(icon='menu'):
        with ui.menu():
            ui.menu_item('Option 1')
            ui.menu_item('Option 2')
            with ui.menu_item('Option 3', auto_close=False):
                with ui.item_section().props('side'):
                    ui.icon('keyboard_arrow_right')
                with ui.menu().props('anchor="top end" self="top start" auto-close'):
                    ui.menu_item('Sub-option 1')
                    ui.menu_item('Sub-option 2')
                    ui.menu_item('Sub-option 3')


@doc.demo('Other content', '''
    A menu can contain any element.
    It only adds a padding around menu items and list items.
    Use a `ui.card` or a layout element with a padding like "p-4" for everything else.

    A single `ui.card`, `ui.date`, `ui.time` or color picker has no frame of its own inside a menu.
    `ui.date` and `ui.time` still look like Quasar.
''')
def other_content() -> None:
    with ui.button('Settings'):
        with ui.menu(), ui.card():
            ui.input('Name', value='My project')
            ui.switch('Public', value=True)
    with ui.button('Date'):
        with ui.menu():
            ui.date(value='2026-01-01')


doc.text('Position and behavior', '''
    The menu opens below its parent element.
    You can change this with the props of [QMenu](https://quasar.dev/vue-components/menu),
    for example "anchor", "self" and "offset" for the position or "fit" to make it at least as wide as the parent.
    The default distance of 4 pixels is only used if neither "anchor", "self" nor "cover" is set.

    Use "persistent" to keep the menu open when clicking outside or pressing the Escape key,
    and "no-parent-event" if a click on the parent should not open it.
    The props "transition-show", "transition-hide" and "transition-duration" replace the default animation.
''')

doc.text('Keyboard', '''
    Use the up and down arrow keys, Home and End to move between the items and Enter or Space to select one.
    The right arrow key opens a sub-menu, and the left arrow key closes it.
    Escape closes the menu.
    Inputs, sliders and other controls inside a menu keep their own keys.
''')

doc.reference(ui.menu, title='Reference for ui.menu')
doc.reference(ui.menu_item, title='Reference for ui.menu_item')
