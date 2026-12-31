from typing import Literal

import pytest
from selenium.webdriver.common.by import By

from sleekpy import ui
from sleekpy.testing import Screen


def test_text_children_and_closing(screen: Screen):
    closed: list[bool] = []

    @ui.page('/')
    def page():
        with ui.banner('Version 2 is out.', closable=True, on_close=lambda: closed.append(True)) as banner:
            ui.link('Read more', '/more')
        ui.button('Update', on_click=lambda: banner.set_text('Version 3 is out.'))
        ui.button('Show', on_click=lambda: banner.set_visibility(True))

    screen.open('/')
    screen.should_contain('Version 2 is out.')
    screen.should_contain('Read more')
    screen.click('Update')
    screen.should_contain('Version 3 is out.')

    screen.find_by_css('[aria-label="Close"]').click()
    screen.should_not_contain('Version 3 is out.')
    assert closed == [True]
    screen.click('Show')
    screen.should_contain('Version 3 is out.')


@pytest.mark.parametrize('position', ['top', 'bottom', 'left', 'right'])
def test_position_keeps_banner_in_view_without_covering_content(screen: Screen, position: str):
    @ui.page('/')
    def page():
        ui.context.client.content.classes('p-0')
        ui.banner('Always here', position=position, sticky=True)  # type: ignore[arg-type]
        ui.label('Content').classes('w-full h-[2000px]')

    def rect(text: str) -> dict:
        return screen.selenium.execute_script(
            'return (arguments[0].closest("[data-slot=banner]") ?? arguments[0]).getBoundingClientRect()',
            screen.find(text))

    screen.open('/')
    screen.wait(0.5)
    before = rect('Always here')
    if position == 'top':
        assert rect('Content')['top'] >= before['bottom']
    screen.selenium.execute_script('window.scrollTo(0, document.body.scrollHeight)')
    screen.wait(0.5)
    banner, content = rect('Always here'), rect('Content')
    assert banner == before, 'the banner should not scroll with the page'
    if position == 'bottom':
        assert content['bottom'] <= banner['top']
    if position == 'left':
        assert content['left'] >= banner['right']
    if position == 'right':
        assert content['right'] <= banner['left']


def test_bottom_banner_ends_the_page_unless_it_is_sticky(screen: Screen):
    @ui.page('/')
    def page():
        ui.banner('The end', position='bottom')
        ui.label('Content').classes('h-[2000px]')

    def bottom(text: str) -> float:
        return screen.selenium.execute_script('return arguments[0].getBoundingClientRect().bottom', screen.find(text))

    screen.open('/')
    screen.wait(0.5)
    window_height = screen.selenium.execute_script('return window.innerHeight')
    assert bottom('The end') > window_height
    screen.selenium.execute_script('window.scrollTo(0, document.body.scrollHeight)')
    screen.wait(0.5)
    assert bottom('Content') < bottom('The end') <= window_height


@pytest.mark.parametrize('remember', ['session', 1, 4 / 86400, None])
def test_remembering_that_the_banner_was_closed(screen: Screen, remember: Literal['session'] | float | None):
    @ui.page('/')
    def page(text: str = 'Version 2 is out.'):
        banner = ui.banner(text, closable=True, remember=remember)
        ui.button('Show', on_click=lambda: banner.set_visibility(True))

    screen.open('/')
    screen.find_by_css('[aria-label="Close"]').click()
    screen.should_not_contain('Version 2 is out.')

    screen.open('/')
    if remember is None:
        screen.should_contain('Version 2 is out.')
        return
    screen.should_contain('Show')
    screen.wait(0.5)
    screen.should_not_contain('Version 2 is out.')
    screen.click('Show')
    screen.should_contain('Version 2 is out.')

    screen.open('/?text=Version 3 is out.')
    screen.should_contain('Version 3 is out.')

    if remember == 4 / 86400:
        screen.wait(4)
        screen.open('/')
        screen.should_contain('Version 2 is out.')


def test_banners_at_all_edges_can_be_closed(screen: Screen):
    @ui.page('/')
    def page():
        for position in ('left', 'right', 'top', 'bottom'):
            ui.banner(f'At the {position}', position=position, sticky=True, closable=True)

    screen.open('/')
    screen.wait(0.5)
    for position in ('left', 'right', 'top', 'bottom'):  # a click fails if another banner covers the button
        screen.find(f'At the {position}').find_element(
            By.XPATH, './ancestor::*[@data-slot="banner"]//button[@aria-label="Close"]').click()
        screen.should_not_contain(f'At the {position}')
