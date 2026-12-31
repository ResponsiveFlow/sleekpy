import pytest
from selenium.webdriver.common.by import By

from sleekpy import ui
from sleekpy.testing import Screen


@pytest.mark.parametrize('dark', [False, True])
def test_custom_colors_win(screen: Screen, dark: bool):
    @ui.page('/', dark=dark)
    def page():
        with ui.header():
            ui.label('Default')
        with ui.footer().classes('bg-primary text-white'):
            ui.label('Colored')

    screen.open('/')
    default, colored = (screen.find(text).find_element(By.XPATH, './..') for text in ['Default', 'Colored'])
    assert default.value_of_css_property('color') != 'rgba(255, 255, 255, 1)'
    assert colored.value_of_css_property('color') == 'rgba(255, 255, 255, 1)'
    assert colored.value_of_css_property('background-color') == 'rgba(88, 152, 212, 1)'


@pytest.mark.parametrize('add_scroll_padding', [True, False])
def test_no_scroll_padding(screen: Screen, add_scroll_padding: bool):
    @ui.page('/')
    def page():
        ui.header(add_scroll_padding=add_scroll_padding).classes('h-[50px]')
        for i in range(100):
            with ui.link_target(f'line{i}'):
                ui.link(f'Line {i}', f'#line{i}')

    screen.open('/')
    screen.should_contain('Line 0')

    screen.click('Line 10')
    screen.wait(0.5)
    line_y = screen.selenium.execute_script("return arguments[0].getBoundingClientRect()['y'];", screen.find('Line 10'))
    if add_scroll_padding:
        assert line_y > 50
    else:
        assert line_y < 50
