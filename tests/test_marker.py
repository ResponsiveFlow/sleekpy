from selenium.webdriver.common.by import By

from nicegui import ui
from nicegui.testing import Screen, User


def test_marker(screen: Screen):
    @ui.page('/')
    def page():
        marker = ui.marker('Working', icon='search').props('role=status')
        with marker:
            ui.link('details', '/')
        ui.button('Finish', on_click=lambda: marker.set_text('Done'))

    screen.open('/')
    screen.should_contain('Working')
    status = screen.selenium.find_element(By.CSS_SELECTOR, '[role=status]')
    assert status.find_element(By.LINK_TEXT, 'details')
    screen.click('Finish')
    screen.should_contain('Done')


async def test_user_sees_marker(user: User):
    @ui.page('/')
    def page():
        ui.marker('Today', variant='separator').mark('divider')

    await user.open('/')
    await user.should_see('Today')
    await user.should_see(marker='divider', content='Today')
