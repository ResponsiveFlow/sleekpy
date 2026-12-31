from pathlib import Path

from sleekpy import ui
from sleekpy.testing import Screen, User


def test_title_description_and_updates(screen: Screen):
    attachment: ui.attachment

    @ui.page('/')
    def page():
        nonlocal attachment
        attachment = ui.attachment('report.pdf', description='2.4 MB', state='uploading')

        def finish() -> None:
            attachment.title = 'final.pdf'
            attachment.description = '3 MB'
            attachment.state = 'error'

        ui.button('Finish', on_click=finish)

    screen.open('/')
    screen.should_contain('report.pdf')
    screen.should_contain('2.4 MB')
    screen.should_contain('Uploading')
    screen.click('Finish')
    screen.should_contain('final.pdf')
    screen.should_contain('3 MB')
    screen.should_contain('Failed')


def test_card_and_action_clicks(screen: Screen):
    clicks: list[str] = []

    @ui.page('/')
    def page():
        with ui.attachment('report.pdf', on_click=lambda: clicks.append('card')):
            ui.button('Remove', variant='ghost', on_click=lambda: clicks.append('action'))

    screen.open('/')
    screen.click('report.pdf')
    screen.wait(0.5)
    assert clicks == ['card']
    screen.click('Remove')
    screen.wait(0.5)
    assert clicks == ['card', 'action']

    screen.find_by_css('[aria-label="report.pdf"]').send_keys('\n')
    screen.wait(0.5)
    assert clicks == ['card', 'action', 'card']


def test_local_image(screen: Screen):
    @ui.page('/')
    def page():
        ui.attachment('logo.png', image=Path(__file__).parent / 'logo_square.png')

    screen.open('/')
    image = screen.find_by_tag('img')
    screen.wait(0.5)
    assert screen.selenium.execute_script('return arguments[0].naturalWidth', image) > 0


async def test_simulated_user(user: User):
    clicks: list[str] = []

    @ui.page('/')
    def page():
        ui.attachment('report.pdf', description='2.4 MB', on_click=lambda: clicks.append('card'))

    await user.open('/')
    await user.should_see('report.pdf')
    await user.should_see('2.4 MB')
    user.find('report.pdf').click()
    assert clicks == ['card']
