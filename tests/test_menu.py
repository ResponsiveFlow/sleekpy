from selenium.webdriver.common.keys import Keys

from nicegui import ui
from nicegui.testing import Screen


def test_menu(screen: Screen):
    @ui.page('/')
    def page():
        with ui.button('Menu'):
            with ui.menu():
                ui.menu_item('Item 1')
                ui.menu_item('Item 2')
                ui.menu_item('Item 3')

    screen.open('/')
    screen.click('Menu')
    screen.should_contain('Item 1')


def test_keyboard_navigation(screen: Screen):
    @ui.page('/')
    def page():
        with ui.button('Menu'):
            with ui.menu():
                ui.menu_item('Item 1', lambda: ui.notify('Selected 1'))
                ui.menu_item('Item 2', lambda: ui.notify('Selected 2')).props('disable')
                ui.menu_item('Item 3', lambda: ui.notify('Selected 3'))
                with ui.menu_item('More', auto_close=False):
                    with ui.menu().props('anchor="top end" self="top start"'):
                        ui.menu_item('Sub-item', lambda: ui.notify('Selected sub-item'))

    screen.open('/')
    screen.click('Menu')
    screen.should_contain('Item 1')
    screen.type(Keys.ARROW_DOWN)
    screen.type(Keys.ARROW_DOWN)
    screen.type(Keys.ENTER)
    screen.should_contain('Selected 3')
    screen.should_not_contain('Item 1')

    screen.click('Menu')
    screen.should_contain('Item 1')
    screen.type(Keys.END)
    screen.type(Keys.ARROW_RIGHT)
    screen.should_contain('Sub-item')
    screen.type(Keys.ARROW_LEFT)
    screen.should_not_contain('Sub-item')
    screen.should_contain('Item 1')


def test_destructive_item(screen: Screen):
    @ui.page('/')
    def page():
        with ui.button('Menu'):
            with ui.menu():
                ui.menu_item('Rename')
                ui.menu_item('Delete', variant='destructive')

    screen.open('/')
    screen.click('Menu')
    assert screen.find('Delete').value_of_css_property('color') != screen.find('Rename').value_of_css_property('color')
