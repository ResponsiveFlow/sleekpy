from selenium.webdriver import ActionChains
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

from nicegui import ui
from nicegui.testing import Screen


def test_menubar(screen: Screen):
    @ui.page('/')
    def page():
        with ui.menubar():
            with ui.menubar_menu('File') as menu:
                ui.menu_item('New tab', on_click=lambda: ui.notify('Creating a tab'))
                ui.separator()
                ui.menu_item('Print')
            with ui.menubar_menu('Edit'):
                ui.menu_item('Undo')
        ui.label().bind_text_from(menu, 'value', lambda value: 'open' if value else 'closed')

    screen.open('/')
    screen.should_contain('closed')
    screen.should_not_contain('New tab')

    screen.click('File')
    screen.should_contain('New tab')
    screen.should_contain('open')

    ActionChains(screen.selenium).move_to_element(screen.find('Edit')).perform()
    screen.should_contain('Undo')
    screen.should_not_contain('New tab')
    screen.should_contain('closed')

    ActionChains(screen.selenium).move_to_element(screen.find('File')).perform()
    screen.click('New tab')
    screen.should_contain('Creating a tab')
    screen.should_not_contain('Print')


def test_keyboard(screen: Screen):
    @ui.page('/')
    def page():
        with ui.menubar():
            with ui.menubar_menu('File'):
                ui.menu_item('New tab')
            with ui.menubar_menu('Disabled').props('disable'):
                ui.menu_item('Nothing')
            with ui.menubar_menu('Edit'):
                ui.menu_item('Undo', on_click=lambda: ui.notify('Undone'))

    def press(key: str) -> None:
        screen.wait(0.3)  # the previous menu moves the focus
        screen.selenium.switch_to.active_element.send_keys(key)

    def focused() -> str:
        return screen.selenium.switch_to.active_element.text

    screen.open('/')
    screen.selenium.find_element(By.TAG_NAME, 'body').send_keys(Keys.TAB)
    assert focused() == 'File'

    press(Keys.ARROW_RIGHT)
    assert focused() == 'Edit'
    press(Keys.ENTER)
    screen.should_contain('Undo')
    screen.wait_for(lambda: focused() == 'Undo')

    press(Keys.ARROW_RIGHT)
    screen.should_contain('New tab')
    screen.wait_for(lambda: focused() == 'New tab')

    press(Keys.ESCAPE)
    screen.should_not_contain('New tab')
    screen.wait_for(lambda: focused() == 'File')

    press(Keys.ARROW_LEFT)
    assert focused() == 'Edit'
    press(Keys.ARROW_DOWN)
    screen.wait_for(lambda: focused() == 'Undo')
    press(Keys.ENTER)
    screen.should_contain('Undone')
    screen.wait_for(lambda: focused() == 'Edit')


def test_open_and_close_from_python(screen: Screen):
    @ui.page('/')
    def page():
        with ui.menubar():
            with ui.menubar_menu('File') as menu:
                ui.menu_item('New tab')
        ui.button('Open', on_click=menu.open).classes('mt-48')
        ui.button('Close', on_click=menu.close)
        ui.button('Rename', on_click=lambda: menu.set_label('Document'))

    screen.open('/')
    screen.click('Open')
    screen.should_contain('New tab')

    screen.click('Close')  # a click outside closes the menu, too
    screen.should_not_contain('New tab')

    screen.click('Rename')
    screen.should_contain('Document')
