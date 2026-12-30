import pytest
from selenium.webdriver.support.color import Color

from nicegui import ui
from nicegui.testing import Screen


@pytest.mark.parametrize('color', ['green', 'green-500', '#00ff00'])
def test_color_takes_precedence_over_variant(screen: Screen, color: str):
    @ui.page('/')
    def page():
        ui.badge('Reference', color=color)
        ui.badge('Secondary', variant='secondary')
        ui.badge('Colored', variant='secondary', color=color)

    def background(text: str) -> str:
        return screen.find(text).value_of_css_property('background-color')

    screen.open('/')
    assert background('Colored') == background('Reference')
    assert background('Colored') != background('Secondary')


def test_outline(screen: Screen):
    @ui.page('/')
    def page():
        ui.badge('Outline', outline=True, color='red')
        ui.badge('Variant', variant='outline', color='red')

    screen.open('/')
    for text in ['Outline', 'Variant']:
        badge = screen.find(text)
        assert Color.from_string(badge.value_of_css_property('background-color')).alpha == '0'
        assert Color.from_string(badge.value_of_css_property('color')).hex == '#f44336'
