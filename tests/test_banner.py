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
