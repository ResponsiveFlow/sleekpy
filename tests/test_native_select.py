import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.remote.webelement import WebElement
from selenium.webdriver.support.ui import Select

from nicegui import ui
from nicegui.testing import Screen


def _get_text(option: WebElement) -> str:
    return (option.get_attribute('textContent') or '').strip()  # also if the list is closed


def test_selecting_keeps_the_type_of_the_value(screen: Screen):
    @ui.page('/')
    def page():
        select = ui.native_select([1, 2, 3], on_change=lambda e: ui.notify(f'changed to {e.value!r}'))
        ui.label().bind_text_from(select, 'value', lambda value: f'value: {value!r}')

    screen.open('/')
    screen.should_contain('value: None')
    element = screen.selenium.find_element(By.TAG_NAME, 'select')
    assert element.get_attribute('value') == ''  # the first option is not shown as selected
    Select(element).select_by_visible_text('2')
    screen.should_contain('changed to 2')
    screen.should_contain('value: 2')


def test_groups_and_set_options(screen: Screen):
    @ui.page('/')
    def page():
        select = ui.native_select({'Fruits': ['Apple', 'Pear'], 'Vegetables': {'c': 'Carrot'}}, value='Pear')
        ui.label().bind_text_from(select, 'value', lambda value: f'value: {value}')
        ui.button('Replace', on_click=lambda: select.set_options({'x': 'Xylophone'}))

    screen.open('/')
    screen.should_contain('value: Pear')
    element = screen.selenium.find_element(By.TAG_NAME, 'select')
    groups = element.find_elements(By.TAG_NAME, 'optgroup')
    assert [group.get_attribute('label') for group in groups] == ['Fruits', 'Vegetables']
    Select(element).select_by_visible_text('Carrot')
    screen.should_contain('value: c')

    screen.click('Replace')
    screen.should_contain('value: None')
    assert [_get_text(option) for option in Select(element).options] == ['', 'Xylophone']


def test_placeholder_is_shown_until_a_value_is_selected(screen: Screen):
    @ui.page('/')
    def page():
        select = ui.native_select(['A', 'B'], placeholder='Choose')
        ui.button('Set', on_click=lambda: select.set_value('B'))
        ui.button('Reset', on_click=lambda: select.set_value(None))

    screen.open('/')
    element = screen.selenium.find_element(By.TAG_NAME, 'select')
    assert _get_text(Select(element).first_selected_option) == 'Choose'
    screen.click('Set')
    screen.wait_for(lambda: Select(element).first_selected_option.text == 'B')
    assert len(Select(element).options) == 2
    screen.click('Reset')
    screen.wait_for(lambda: len(Select(element).options) == 3)
    assert _get_text(Select(element).first_selected_option) == 'Choose'


def test_value_refused_by_the_server_is_not_kept_in_the_browser(screen: Screen):
    @ui.page('/')
    def page():
        def refuse(e):
            if e.value == 'B':
                e.sender.value = 'A'
                ui.notify('refused B')

        ui.native_select(['A', 'B'], value='A', on_change=refuse)

    screen.open('/')
    element = screen.selenium.find_element(By.TAG_NAME, 'select')
    Select(element).select_by_visible_text('B')
    screen.should_contain('refused B')
    screen.wait_for(lambda: Select(element).first_selected_option.text == 'A')


def test_invalid_value():
    with pytest.raises(ValueError, match='Invalid value: C'):
        ui.native_select(['A', 'B'], value='C')
