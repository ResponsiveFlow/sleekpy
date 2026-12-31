from selenium.webdriver import ActionChains

from sleekpy import ui
from sleekpy.testing import Screen


def test_hover_card(screen: Screen):
    @ui.page('/')
    def page():
        with ui.link('Trigger', '/'):
            with ui.hover_card() as card:
                ui.label('Card content')
                ui.button('Action', on_click=lambda: ui.notify('Clicked'))
        ui.label('Elsewhere').classes('mt-48')
        ui.label().bind_text_from(card, 'value', lambda value: 'open' if value else 'closed')

    screen.open('/')
    screen.should_contain('closed')
    screen.should_not_contain('Card content')

    ActionChains(screen.selenium).move_to_element(screen.find('Trigger')).perform()
    screen.should_contain('Card content')
    screen.should_contain('open')

    ActionChains(screen.selenium).move_to_element(screen.find('Card content')).perform()
    screen.wait(0.5)  # longer than the closing delay
    screen.click('Action')
    screen.should_contain('Clicked')

    ActionChains(screen.selenium).move_to_element(screen.find('Elsewhere')).perform()
    screen.should_contain('closed')
    screen.should_not_contain('Card content')


def test_open_and_close_from_python(screen: Screen):
    @ui.page('/')
    def page():
        with ui.label('Trigger'):
            with ui.hover_card() as card:
                ui.label('Card content')
        ui.button('Open', on_click=card.open)
        ui.button('Close', on_click=card.close)

    screen.open('/')
    screen.click('Open')
    screen.should_contain('Card content')

    screen.click('Close')
    screen.should_not_contain('Card content')
