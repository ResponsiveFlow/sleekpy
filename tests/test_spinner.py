from nicegui import ui
from nicegui.testing import Screen


def test_spinner(screen: Screen):
    @ui.page('/')
    def page():
        ui.spinner(size='3em', thickness=10)

    screen.open('/')
    element = screen.find_by_tag('svg')
    assert element.get_attribute('role') == 'status'
    assert element.get_attribute('width') == '3em'
    assert element.get_attribute('height') == '3em'
    assert element.get_attribute('stroke-width') == '4'  # the default thickness 5 is a line width of 2


def test_other_spinner_types_are_quasar(screen: Screen):
    @ui.page('/')
    def page():
        ui.spinner('dots')

    screen.open('/')
    assert screen.find_by_class('q-spinner')
