import pytest
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

from nicegui import ui
from nicegui.elements.sheet import SheetSide
from nicegui.testing import Screen


@pytest.mark.parametrize('side', ['left', 'right', 'top', 'bottom'])
def test_sides(screen: Screen, side: SheetSide):
    @ui.page('/')
    def page():
        with ui.sheet(side).classes('my-sheet') as sheet:
            ui.label('Content')
        ui.button('Open', on_click=sheet.open)

    screen.open('/')
    screen.should_not_contain('Content')

    screen.click('Open')
    screen.should_contain('Content')
    screen.wait(0.5)
    rect = screen.find_by_class('my-sheet').rect
    width, height = screen.selenium.execute_script('return [innerWidth, innerHeight]')
    distances = {
        'left': rect['x'],
        'right': width - rect['x'] - rect['width'],
        'top': rect['y'],
        'bottom': height - rect['y'] - rect['height'],
    }
    opposite = {'left': 'right', 'right': 'left', 'top': 'bottom', 'bottom': 'top'}[side]
    assert distances.pop(opposite) > 50
    assert list(distances.values()) == pytest.approx([8, 8, 8], abs=1)

    screen.type(Keys.ESCAPE)
    screen.should_not_contain('Content')


def test_await_sheet(screen: Screen):
    @ui.page('/')
    def page():
        with ui.sheet() as sheet:
            ui.button('Save', on_click=lambda: sheet.submit('saved'))

        async def show() -> None:
            ui.notify(f'Result: {await sheet}')

        ui.button('Open', on_click=show)

    screen.open('/')
    screen.click('Open')
    screen.wait(0.5)
    screen.click('Save')
    screen.should_contain('Result: saved')


def test_dragging_the_handle(screen: Screen):
    @ui.page('/')
    def page():
        with ui.sheet('bottom') as sheet:
            ui.label('Content').classes('h-40')
        ui.button('Open', on_click=sheet.open)
        ui.label().bind_text_from(sheet, 'value', lambda value: f'Open: {value}')

    screen.open('/')
    screen.click('Open')
    screen.wait(0.5)

    def drag(distance: int) -> None:
        handle = screen.selenium.find_element(By.CSS_SELECTOR, '[data-slot="sheet-handle"]')
        ActionChains(screen.selenium).click_and_hold(handle).move_by_offset(0, distance).pause(0.2) \
            .move_by_offset(0, 1).release().perform()

    drag(20)
    screen.wait(0.5)
    screen.should_contain('Open: True')

    drag(150)
    screen.should_contain('Open: False')
    screen.should_not_contain('Content')
