from sleekpy import ui

from . import doc


@doc.demo(ui.questionnaire)
def main_demo() -> None:
    ui.questionnaire([
        {'name': 'direction', 'title': 'What should we build next?', 'description': 'Choose one.',
         'options': {'delegation': 'Delegation', 'questions': 'Question prompts'},
         'input': 'Another answer', 'required': True},
        {'name': 'features', 'title': 'Which features?', 'options': ['Search', 'Export'], 'multiple': True},
        {'name': 'notes', 'title': 'Anything else?', 'input': 'Your answer'},
    ], on_submit=lambda e: ui.notify(e.value)).classes('max-w-sm')


@doc.demo('Answers', '''
    The value is a dictionary which maps the name of each question to its answer.

    - Single choice: the value of the option, or the text of the free text field.
    - Multiple choice: a list of the chosen values, with the own text as last item.
    - Only free text: a string.
    - Unanswered and skipped questions are not in the dictionary.

    Pass `value` to start with answers, for example to resume later.
    It always starts at the first question.
''')
def answers() -> None:
    questionnaire = ui.questionnaire([
        {'name': 'size', 'title': 'Team size?', 'options': {1: 'Just me', 10: 'Up to ten'}},
        {'name': 'tools', 'title': 'Which tools?', 'options': ['Chat', 'Tickets'], 'input': 'Other', 'multiple': True},
    ], value={'size': 10, 'tools': ['Chat', 'Wiki']}).classes('max-w-sm')
    ui.label().bind_text_from(questionnaire, 'value', str)


@doc.demo('Option descriptions and shortcuts', '''
    An option can have a description.
    Pass a dictionary with "label" and "description" instead of the label.

    With `shortcuts=True` the number keys 1 to 9 choose the options.
    They work while the focus is inside the questionnaire, but not while typing text.
''')
def shortcuts() -> None:
    ui.questionnaire([
        {'name': 'plan', 'title': 'Choose a plan', 'options': {
            'free': {'label': 'Free', 'description': 'For personal projects.'},
            'team': {'label': 'Team', 'description': 'For working together.'},
        }},
    ], shortcuts=True).classes('max-w-sm')


@doc.demo('In a dialog', '''
    The questionnaire does not close or hide anything.
    Do that in `on_submit`.
    It starts at the first question when the dialog is opened again, and keeps the answers.
''')
def dialog() -> None:
    def submit() -> None:
        ui.notify(questionnaire.value)
        popup.close()

    with ui.dialog() as popup, ui.card().classes('w-96'):
        questionnaire = ui.questionnaire([
            {'name': 'rating', 'title': 'How was it?', 'options': ['Good', 'Bad'], 'required': True},
            {'name': 'comment', 'title': 'Why?', 'input': 'Your comment'},
        ], on_submit=submit)
    ui.button('Give feedback', on_click=popup.open)


@doc.demo('Other languages', '''
    The texts of the element are English, whatever the page language is.
    Change them with props.
''')
def labels() -> None:
    ui.questionnaire([
        {'name': 'colore', 'title': 'Quale colore?', 'options': ['Rosso', 'Blu']},
        {'name': 'note', 'title': 'Altro?', 'input': 'La tua risposta'},
    ]).props('previous-label="Indietro" skip-label="Salta" next-label="Avanti" submit-label="Invia" '
             'progress-label="Domanda {current} di {total}" error-message="Rispondi alla domanda."') \
        .classes('max-w-sm')


doc.text('Behavior', '''
    One question is shown at a time.
    "Next" and the Enter key go on.
    A required question without an answer shows an error.
    Optional questions have a "Skip" button, which removes the answer and goes on.
    On the last question it submits.

    Submitting leaves the element as it is.
    Questions cannot depend on earlier answers, and there are no custom validation functions.
''')

doc.reference(ui.questionnaire)
