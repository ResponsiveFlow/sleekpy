from sleekpy import ui

from . import doc


@doc.demo(ui.textarea)
def main_demo() -> None:
    ui.textarea(label='Text', placeholder='start typing',
                on_change=lambda e: result.set_text('you typed: ' + e.value))
    result = ui.label()


@doc.demo('Clearable', '''
    The `clearable` prop adds a button to the textarea that clears the text.
''')
def clearable():
    i = ui.textarea(value='some text').props('clearable')
    ui.label().bind_text_from(i, 'value')


@doc.demo('Size and character count', '''
    The `rows` prop sets the initial height, and the user can drag the corner to change it.
    With the `autogrow` prop the textarea grows with its content.
    The props `counter` and `maxlength` limit the length of the text and show how much of it is used.
''')
def size_and_counter():
    ui.textarea('Two rows').props('rows=2')
    ui.textarea('Growing', value='Press Enter to add lines').props('autogrow')
    ui.textarea('Short bio').props('counter maxlength=80 rows=2')


@doc.demo('Required', '''
    Set `required=True` if the textarea must not be empty, or pass an error message.
    See [`ui.input`](input#required) for more details.
''')
def required():
    feedback = ui.textarea('Feedback', required='Tell us what you think')
    ui.button('Send', on_click=lambda: feedback.validate() and ui.notify('Thank you!'))


doc.reference(ui.textarea)
