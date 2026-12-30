import pytest
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys

from nicegui import ui
from nicegui.testing import Screen

QUESTIONS: list = [
    {'name': 'direction', 'title': 'Direction?', 'options': {1: 'Delegation', 2: 'Prompts'}, 'input': 'Another',
     'required': True},
    {'name': 'features', 'title': 'Features?', 'options': ['Search', 'Export'], 'input': 'Own feature',
     'multiple': True},
    {'name': 'notes', 'title': 'Notes?', 'input': 'Your note'},
]


def test_answering_and_submitting(screen: Screen):
    submitted: list[dict] = []

    @ui.page('/')
    def page():
        questionnaire = ui.questionnaire(QUESTIONS, on_submit=lambda e: submitted.append(e.value))
        ui.label().bind_text_from(questionnaire, 'value', lambda value: f'value: {value}')

    screen.open('/')
    screen.should_contain('Question 1 of 3')
    screen.should_not_contain('Skip', duration=0.5)
    screen.click('Next')
    screen.should_contain('Please answer this question.')

    screen.click('Prompts')
    screen.should_contain("value: {'direction': 2}")
    screen.should_not_contain('Please answer this question.')
    screen.click('Next')

    screen.click('Export')
    screen.click('Search')
    screen.selenium.find_element(By.XPATH, '//input[@aria-label="Own feature"]').send_keys('Sync' + Keys.ENTER)
    screen.should_contain("'features': ['Search', 'Export', 'Sync']")

    screen.selenium.find_element(By.XPATH, '//input[@aria-label="Your note"]').send_keys('Hi')
    screen.click('Previous')
    screen.should_contain('Question 2 of 3')
    screen.click('Skip')
    screen.click('Submit')
    screen.wait_for(lambda: submitted == [{'direction': 2, 'notes': 'Hi'}])


def test_own_answer_presets_and_shortcuts(screen: Screen):
    questionnaires: list[ui.questionnaire] = []

    @ui.page('/')
    def page():
        questionnaires.append(ui.questionnaire(QUESTIONS, value={'direction': 'Neither'}, shortcuts=True))
        ui.label().bind_text_from(questionnaires[0], 'value', lambda value: f'value: {value}')

    screen.open('/')
    text = screen.selenium.find_element(By.XPATH, '//input[@aria-label="Another"]')
    assert text.get_attribute('value') == 'Neither'

    radio = screen.selenium.find_element(By.XPATH, '//input[@type="radio"]')
    radio.send_keys('1')
    screen.should_contain("value: {'direction': 1}")
    assert text.get_attribute('value') == ''

    text.send_keys('2')  # number keys are typed into the text field
    screen.should_contain("value: {'direction': '2'}")

    questionnaires[0].value = {'direction': 2, 'unknown': 'x', 'features': ['Export', 'Search']}
    screen.should_contain("value: {'direction': 2, 'features': ['Search', 'Export']}")
    screen.wait_for(lambda: text.get_attribute('value') == '')
    assert screen.selenium.find_elements(By.XPATH, '//input[@type="radio"]')[1].is_selected()


@pytest.mark.parametrize('questions,value', [
    ([], None),
    ([{'name': 'a', 'title': 'A'}], None),
    ([{'title': 'A', 'input': 'x'}], None),
    ([{'name': 'a', 'title': 'A', 'input': 'x'}, {'name': 'a', 'title': 'B', 'input': 'x'}], None),
    ([{'name': 'a', 'title': 'A', 'input': 'x', 'multiple': True}], None),
    ([{'name': 'a', 'title': 'A', 'option': ['x']}], None),
    ([{'name': 'a', 'title': 'A', 'options': ['x']}], {'a': 'y'}),
    ([{'name': 'a', 'title': 'A', 'options': ['x']}], {'b': 'x'}),
])
def test_invalid_definition(screen: Screen, questions: list, value: dict | None):
    @ui.page('/')
    def page():
        with pytest.raises(ValueError):
            ui.questionnaire(questions, value=value)
        ui.label('done')

    screen.open('/')
    screen.should_contain('done')
