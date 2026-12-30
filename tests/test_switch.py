from selenium.webdriver import Keys

from nicegui import ui
from nicegui.testing import Screen


def test_required(screen: Screen):
    @ui.page('/')
    def page():
        switch = ui.switch('Terms', required='Please accept')
        ui.button('Validate', on_click=switch.validate)

    screen.open('/')
    screen.should_contain('Terms')
    screen.should_not_contain('Please accept')

    screen.type(Keys.TAB)
    screen.type(Keys.TAB)
    screen.should_contain('Please accept')

    screen.click('Terms')
    screen.should_not_contain('Please accept')

    screen.click('Terms')
    screen.should_contain('Please accept')
