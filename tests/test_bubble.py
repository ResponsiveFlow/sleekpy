import pytest
from selenium.webdriver.common.by import By

from nicegui import ui
from nicegui.testing import Screen, User


def test_text_is_plain_and_can_change(screen: Screen):
    @ui.page('/')
    def page():
        bubble = ui.bubble('<b>first</b>\nsecond')
        ui.button('More', on_click=lambda: bubble.set_text(bubble.text + ' third'))

    screen.open('/')
    screen.should_contain('<b>first</b>\nsecond')
    screen.click('More')
    screen.should_contain('second third')


def test_reactions_can_change(screen: Screen):
    @ui.page('/')
    def page():
        bubble = ui.bubble('Deployed!', reactions=['🎉'])
        ui.button('Like', on_click=lambda: bubble.set_reactions(['👍']))

    screen.open('/')
    screen.should_contain('🎉')
    screen.click('Like')
    screen.should_contain('👍')
    screen.should_not_contain('🎉')


def test_children_and_user_classes(screen: Screen):
    @ui.page('/')
    def page():
        with ui.bubble().classes('my-bubble'):
            ui.label('inside')

    screen.open('/')
    assert screen.find_by_class('my-bubble').find_element(By.XPATH, './/*[text()="inside"]')


@pytest.mark.parametrize('content', ['Hello', '🔥'])
async def test_user_sees_bubble(user: User, content: str):
    @ui.page('/')
    def page():
        ui.bubble('Hello', reactions=['🔥'])

    await user.open('/')
    await user.should_see(content)


async def test_text_binding(user: User):
    data = {'answer': 'Hel'}

    @ui.page('/')
    def page():
        ui.bubble().bind_text_from(data, 'answer')
        ui.button('Go', on_click=lambda: data.update(answer='Hello'))

    await user.open('/')
    user.find('Go').click()
    await user.should_see('Hello')
