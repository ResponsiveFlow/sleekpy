from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

from sleekpy import ui
from sleekpy.testing import Screen


def test_links_and_current_page(screen: Screen):
    @ui.page('/components')
    def components():
        ui.label('Components page')

    @ui.page('/')
    def page():
        with ui.breadcrumb():
            ui.breadcrumb_item('Home', '/')
            ui.breadcrumb_item('Components', components)
            ui.breadcrumb_item('Breadcrumb')

    screen.open('/')
    assert screen.find('Home').find_element(
        By.XPATH, './..').get_attribute('href') == f'http://localhost:{Screen.PORT}/'
    current = screen.selenium.find_element(By.CSS_SELECTOR, '[aria-current="page"]')
    assert current.text == 'Breadcrumb'
    assert current.get_attribute('aria-disabled') == 'true'

    screen.click('Components')
    screen.should_contain('Components page')


def test_on_click_and_menu(screen: Screen):
    @ui.page('/')
    def page():
        with ui.breadcrumb(separator='/'):
            ui.breadcrumb_item('Home', on_click=lambda: ui.notify('Going home'))
            with ui.breadcrumb_item(icon='more_horiz'):
                with ui.menu():
                    ui.menu_item('Documentation', on_click=lambda: ui.notify('Going to the documentation'))
            ui.breadcrumb_item('Breadcrumb')

    screen.open('/')
    screen.click('Home')
    screen.should_contain('Going home')

    screen.selenium.find_element(By.CSS_SELECTOR, '[aria-label="More"]').send_keys(Keys.ENTER)
    screen.click('Documentation')
    screen.should_contain('Going to the documentation')


def test_separators_between_visible_items(screen: Screen):
    @ui.page('/')
    def page():
        with ui.breadcrumb(separator='/').classes('trail'):
            first = ui.breadcrumb_item('One', '/')
            ui.breadcrumb_item('Two', '/')
            ui.breadcrumb_item('Three')
        ui.button('Hide first', on_click=lambda: first.set_visibility(False))

    screen.open('/')

    def trail() -> str:
        return screen.find_by_class('trail').text.replace('\n', '')

    assert trail() == 'One/Two/Three'

    screen.click('Hide first')
    screen.wait_for(lambda: trail() == 'Two/Three')
