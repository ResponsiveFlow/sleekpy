from typing import Literal

import pytest

from nicegui import app, ui
from nicegui.testing import Screen


@pytest.mark.parametrize('unocss', [None, 'mini', 'wind3', 'wind4'])
def test_dark_mode(screen: Screen, unocss: Literal['mini', 'wind3', 'wind4'] | None):
    app.config.unocss = unocss

    @ui.page('/')
    def page():
        ui.label('Hello')
        dark = ui.dark_mode()
        ui.button('Dark', on_click=dark.enable)
        ui.button('Light', on_click=dark.disable)
        ui.button('Auto', on_click=dark.auto)
        ui.button('Toggle', on_click=dark.toggle)

    def assert_dark(value: bool) -> None:
        classes = (screen.find_by_tag('body').get_attribute('class') or '').split()
        assert ('body--dark' in classes) == value
        assert ('body--light' in classes) != value

    screen.open('/')
    screen.should_contain('Hello')
    assert_dark(False)

    screen.click('Dark')
    screen.wait_for_js('document.body.classList.contains("body--dark")', True)
    assert_dark(True)

    screen.click('Auto')
    screen.wait_for_js('document.body.classList.contains("body--dark")', False)
    assert_dark(False)

    screen.click('Toggle')
    screen.wait(0.5)
    screen.assert_py_logger('ERROR', 'Cannot toggle dark mode when it is set to auto.')

    screen.click('Light')
    screen.wait(0.5)
    assert_dark(False)

    screen.click('Toggle')
    screen.wait_for_js('document.body.classList.contains("body--dark")', True)
    assert_dark(True)


@pytest.mark.parametrize('dark', [False, True])
def test_theme_of_an_area(screen: Screen, dark: bool):
    buttons: dict[str, ui.button] = {}

    @ui.page('/', dark=dark)
    def page():
        for theme in ['light', 'dark', 'inverted']:
            with ui.column().classes(f'theme-{theme}'):
                ui.label(theme).classes('bg-[rgb(255,255,255)] dark:bg-[rgb(0,0,0)]')
                buttons[theme] = ui.button(f'{theme} button')

    def assert_dark(theme: str, value: bool) -> None:
        assert screen.find(theme).value_of_css_property('background-color') == \
            ('rgba(0, 0, 0, 1)' if value else 'rgba(255, 255, 255, 1)')
        color = screen.find_element(buttons[theme]).value_of_css_property('background-color')
        assert ('0.922' in color or '92.2' in color) == value  # the button is light on a dark area

    screen.open('/')
    screen.should_contain('inverted button')
    assert_dark('light', False)
    assert_dark('dark', True)
    assert_dark('inverted', not dark)
