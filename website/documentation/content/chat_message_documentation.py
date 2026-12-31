from sleekpy import ui

from . import doc


@doc.demo(ui.chat_message)
def main_demo() -> None:
    ui.chat_message('Hello NiceGUI!',
                    name='Robot',
                    stamp='now',
                    avatar='https://robohash.org/ui')


@doc.demo('HTML text', '''
    Using the `text_html` parameter, you can send HTML text to the chat.
    Note that you should specify a sanitize function when displaying user input as HTML to prevent XSS attacks.
''')
def html_text():
    from html_sanitizer import Sanitizer

    ui.chat_message('Without <strong>HTML</strong>')
    ui.chat_message('With <strong>HTML</strong>',
                    text_html=True, sanitize=Sanitizer().sanitize)


@doc.demo('Newline', '''
    You can use newlines in the chat message.
''')
def newline():
    ui.chat_message('This is a\nlong line!')


@doc.demo('Multi-part messages', '''
    You can send multiple message parts by passing a list of strings.
''')
def multiple_messages():
    ui.chat_message(['Hi! 😀', 'How are you?'])


@doc.demo('Chat message with child elements', '''
    You can add child elements to a chat message.
''')
def child_elements():
    with ui.chat_message():
        ui.label('Guess where I am!')
        ui.image('https://nicegui.io/images/bridge/640/360').classes('w-64')


@doc.demo('Conversation', '''
    A sent message stands at the end, with your avatar and the primary color of the theme.
    Use `label` alone as a divider between days.
    The container should have the full width, e.g. with the class "w-full".
''')
def conversation():
    with ui.column().classes('w-full'):
        ui.chat_message(label='Today')
        ui.chat_message('Did you deploy?', name='Alice', stamp='10:41', avatar='https://robohash.org/alice')
        ui.chat_message('Yes, five minutes ago.', stamp='10:42', avatar='https://robohash.org/bob', sent=True)


@doc.demo('Colors and width', '''
    The Quasar props "bg-color", "text-color" and "size" change the bubbles.
    Black text is used on a custom background unless you set "text-color".
''')
def colors_and_width():
    ui.chat_message('Green bubble').props('bg-color=green-3')
    ui.chat_message('Red text').props('text-color=red')
    ui.chat_message('Two thirds wide').props('size=8')


doc.reference(ui.chat_message)
