from nicegui import ui
from nicegui.testing import Screen


def test_animation(screen: Screen):
    @ui.page('/')
    def page():
        ui.skeleton(width='100px').classes('default')
        ui.skeleton(width='100px', animation='wave').classes('wave')
        ui.skeleton(width='100px', animation='none').classes('none')

    def animation(name: str, pseudo: str = '') -> str:
        return screen.selenium.execute_script(
            'return getComputedStyle(document.querySelector(arguments[0]), arguments[1]).animationName',
            f'.{name}', pseudo or None)

    screen.open('/')
    screen.wait_for(lambda: animation('default') == 'sk-skeleton-pulse')
    assert animation('wave') == 'none'
    assert animation('wave', '::after') == 'sk-skeleton-wave'
    assert animation('none') == 'none'
