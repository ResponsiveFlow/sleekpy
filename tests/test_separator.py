from nicegui import ui
from nicegui.testing import Screen


def test_orientation(screen: Screen):
    @ui.page('/')
    def page():
        with ui.column().classes('w-64'):
            ui.separator().classes('horizontal')
        with ui.row().classes('h-16'):
            ui.separator().props('vertical').classes('vertical')

    screen.open('/')
    assert screen.find_by_class('horizontal').size == {'width': 256, 'height': 1}
    assert screen.find_by_class('vertical').size == {'width': 1, 'height': 64}
