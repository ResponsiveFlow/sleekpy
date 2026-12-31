from sleekpy import ui
from sleekpy.testing import Screen


def test_title_and_description(screen: Screen):
    @ui.page('/')
    def page():
        ui.toast('Event created', description='Sunday, December 3')

    screen.open('/')
    screen.should_contain('Event created')
    screen.should_contain('Sunday, December 3')


def test_action(screen: Screen):
    @ui.page('/')
    def page():
        ui.button('Delete', on_click=lambda: ui.toast('File deleted', action='Undo',
                                                      on_action=lambda: ui.label('Restored')))

    screen.open('/')
    screen.click('Delete')
    screen.wait(0.6)  # wait for the toast to slide in
    screen.click('Undo')
    screen.should_contain('Restored')
    screen.wait(1)
    screen.should_not_contain('File deleted')


def test_update_loading_toast(screen: Screen):
    toast: ui.toast
    button: ui.button

    @ui.page('/')
    def page():
        nonlocal toast, button
        toast = ui.toast('Uploading', type='loading')

        def finish() -> None:
            toast.title = 'Upload complete'
            toast.type = 'success'

        button = ui.button('Finish', on_click=finish)

    screen.open('/')
    screen.should_contain('Uploading')
    assert toast.timeout is None
    screen.click('Finish')
    screen.should_contain('Upload complete')
    assert toast.timeout == 5.0


def test_timeout(screen: Screen):
    button: ui.button
    dismissed: list[bool] = []

    @ui.page('/')
    def page():
        nonlocal button

        def show() -> None:
            ui.toast('Short-lived', timeout=1).on_dismiss(lambda: dismissed.append(True))

        button = ui.button('Show', on_click=show)

    screen.open('/')
    screen.click('Show')
    screen.should_contain('Short-lived')
    screen.wait(2)
    screen.should_not_contain('Short-lived')
    assert len(button.client.layout.default_slot.children) == 1
    assert dismissed == [True]
