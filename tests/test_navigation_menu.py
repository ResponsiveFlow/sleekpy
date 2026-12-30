from selenium.webdriver import ActionChains
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

from nicegui import ui
from nicegui.testing import Screen


def test_panels_and_links(screen: Screen):
    @ui.page('/button')
    def button_page():
        ui.label('Button page')

    @ui.page('/')
    def page():
        with ui.navigation_menu():
            with ui.navigation_menu_item('Components'):
                ui.navigation_menu_link('Button', button_page, description='Clickable')
            with ui.navigation_menu_item('Tools'):
                ui.button('Action', on_click=lambda: ui.notify('Clicked'))
            ui.navigation_menu_item('Docs', target='/button', active=True)
        ui.label('Elsewhere').classes('mt-48')

    screen.open('/')
    screen.should_not_contain('Clickable')
    current = screen.selenium.find_element(By.CSS_SELECTOR, '[aria-current="page"]')
    assert current.text == 'Docs'
    assert current.get_attribute('href') == f'http://localhost:{Screen.PORT}/button'

    ActionChains(screen.selenium).move_to_element(screen.find('Components')).perform()
    screen.should_contain('Clickable')

    ActionChains(screen.selenium).move_to_element(screen.find('Tools')).perform()
    screen.should_contain('Action')
    screen.should_not_contain('Clickable')
    ActionChains(screen.selenium).move_to_element(screen.find('Action')).perform()
    screen.wait(0.5)  # longer than the closing delay
    screen.click('Action')
    screen.should_contain('Clicked')

    ActionChains(screen.selenium).move_to_element(screen.find('Elsewhere')).perform()
    screen.should_not_contain('Action')

    screen.click('Components')
    screen.click('Button')
    screen.should_contain('Button page')


def test_keyboard(screen: Screen):
    @ui.page('/')
    def page():
        with ui.navigation_menu():
            with ui.navigation_menu_item('Components'):
                ui.navigation_menu_link('Button', '/')
                ui.navigation_menu_link('Card', '/')
            ui.navigation_menu_item('Docs', target='/')

    def press(key: str) -> None:
        screen.selenium.switch_to.active_element.send_keys(key)

    def focused() -> str:
        return screen.selenium.switch_to.active_element.text

    screen.open('/')
    screen.selenium.find_element(By.TAG_NAME, 'body').send_keys(Keys.TAB)
    press(Keys.ENTER)
    screen.should_contain('Button')
    press(Keys.TAB)
    screen.wait_for(lambda: focused() == 'Button')
    press(Keys.ARROW_DOWN)
    assert focused() == 'Card'

    press(Keys.ESCAPE)
    screen.should_not_contain('Card')
    screen.wait_for(lambda: focused() == 'Components')

    press(Keys.ARROW_RIGHT)
    assert focused() == 'Docs'


def test_link_in_panel_with_sub_pages(screen: Screen):
    def root():
        with ui.navigation_menu():
            with ui.navigation_menu_item('Pages'):
                ui.navigation_menu_link('Other', '/other')
        ui.sub_pages({'/': lambda: ui.label('Main content'), '/other': lambda: ui.label('Other content')})

    screen.ui_run_kwargs['root'] = root
    screen.open('/')
    screen.click('Pages')
    screen.click('Other')
    screen.should_contain('Other content')
    screen.wait(0.5)
    assert not screen.selenium.find_elements(By.CSS_SELECTOR, '.q-menu')  # the panel closes after following a link
