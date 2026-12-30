import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

from nicegui import ui
from nicegui.testing import Screen


def test_typing_and_completing(screen: Screen):
    completed: list[str] = []

    @ui.page('/')
    def page():
        otp = ui.input_otp(label='Code', on_complete=lambda e: completed.append(e.value))
        ui.label().bind_text_from(otp, 'value', lambda value: f'value: {value}')

    screen.open('/')
    element = screen.selenium.find_element(By.XPATH, '//*[@aria-label="Code"]')
    element.send_keys('12a345')
    screen.should_contain('value: 12345')
    assert completed == []

    element.send_keys('6')
    screen.wait_for(lambda: completed == ['123456'])

    element.send_keys(Keys.HOME, '9')  # typing over a filled slot replaces it
    screen.should_contain('value: 923456')
    assert completed == ['123456']


def test_formatted_code_and_clearing(screen: Screen):
    otps: list[ui.input_otp] = []

    @ui.page('/')
    def page():
        otps.append(ui.input_otp(label='Code', value='12'))
        ui.label().bind_text_from(otps[0], 'value', lambda value: f'value: {value}')

        def reject(e):
            e.sender.value = ''
            e.sender.error = 'Wrong code'

        ui.input_otp(4, label='Other', on_complete=reject)

    screen.open('/')
    screen.should_contain('value: 12')
    otps[0].value = '123-456'
    screen.should_contain('value: 123456')
    element = screen.selenium.find_element(By.XPATH, '//*[@aria-label="Code"]')
    screen.wait_for(lambda: element.get_attribute('value') == '123456')
    otps[0].value = ''
    screen.wait_for(lambda: element.get_attribute('value') == '')

    screen.selenium.execute_script('''
        const data = new DataTransfer();
        data.setData("text", "654 321");
        arguments[0].focus();
        arguments[0].dispatchEvent(new ClipboardEvent("paste", {clipboardData: data, bubbles: true, cancelable: true}));
    ''', element)
    screen.should_contain('value: 654321')

    other = screen.selenium.find_element(By.XPATH, '//*[@aria-label="Other"]')
    other.send_keys('0000')
    screen.should_contain('Wrong code')
    screen.wait_for(lambda: other.get_attribute('value') == '')


def test_groups_must_add_up_to_length(screen: Screen):
    @ui.page('/')
    def page():
        with pytest.raises(ValueError):
            ui.input_otp(6, groups=[3, 2])
        ui.label('done')

    screen.open('/')
    screen.should_contain('done')
