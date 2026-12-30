import pytest

from nicegui import ui
from nicegui.testing import Screen


@pytest.mark.parametrize('name, font', [
    ('lucide:house', 'Lucide'),
    ('home', 'Lucide'),  # a Material name with a Lucide equivalent
    ('star', 'Material Icons'),  # a Material name without equivalent
    ('material:home', 'Material Icons'),
    ('o_home', 'Material Icons Outlined'),
])
def test_icon_set(screen: Screen, name: str, font: str):
    @ui.page('/')
    def page():
        ui.icon(name)

    screen.open('/')
    assert screen.find_by_tag('i').value_of_css_property('font-family').strip('"') == font
