from sleekpy import events, ui

from . import doc


@doc.demo(ui.input_otp)
def main_demo() -> None:
    ui.input_otp(label='One-time code',
                 on_change=lambda e: result.set_text(f'you typed: {e.value}'),
                 on_complete=lambda e: ui.notify(f'Complete: {e.value}'))
    result = ui.label()


@doc.demo('Groups', '''
    Pass `groups` to divide the slots by separators.
    The sizes must add up to the length.
''')
def groups() -> None:
    ui.input_otp(6, groups=[3, 3])
    ui.input_otp(6, groups=[2, 2, 2])


@doc.demo('Letters and digits', '''
    Only digits are allowed by default, and phones show the numeric keyboard.
    Use `pattern="alphanumeric"` to allow letters, too.
    You can also pass a regular expression which matches one allowed character.
    Other characters are dropped, also when pasting.
''')
def pattern() -> None:
    ui.input_otp(label='Letters and digits', pattern='alphanumeric')
    ui.input_otp(4, label='Hexadecimal', pattern='[0-9A-F]')


@doc.demo('Wrong code', '''
    Use `on_complete` to check the code as soon as all characters are entered.
    To start over, clear the value first and then set the `error` message.
    The message disappears with the next character.

    The parameters `validation` and `required` work like the ones of `ui.input`.
''')
def wrong_code() -> None:
    def check(e: events.ValueChangeEventArguments) -> None:
        if e.value == '123456':
            ui.notify('Correct!')
        else:
            otp.value = ''
            otp.error = 'Wrong code, try again.'

    otp = ui.input_otp(label='Enter 123456', on_complete=check)


@doc.demo('Width and height', '''
    The slots share the available width, for example with `w-full` or inside a card with `items-stretch`.
    Use Tailwind classes for the slots to change their height and text size.
''')
def size() -> None:
    ui.input_otp(groups=[3, 3]).classes('w-full')
    ui.input_otp(4).classes('w-full **:data-[slot=input-otp-slot]:h-12 **:data-[slot=input-otp-slot]:text-xl')


@doc.demo('Verify your login', '''
    There is no separate form element.
    A form is a card with the input, a few texts and buttons.
''')
def verify_your_login() -> None:
    def verify() -> None:
        if otp.validate():
            ui.notify('Login verified')

    with ui.card().classes('w-full max-w-sm items-stretch'):
        with ui.column().classes('gap-1'):
            ui.label('Verify your login').classes('text-base font-medium')
            ui.label('Enter the code we sent to m@example.com.').classes('text-sm opacity-60')
        with ui.column().classes('items-stretch gap-2'):
            with ui.row().classes('items-center justify-between'):
                ui.label('Verification code').classes('text-sm font-medium')
                ui.button('Resend code', icon='refresh', variant='outline', size='xs',
                          on_click=lambda: ui.notify('A new code is on its way'))
            otp = ui.input_otp(groups=[3, 3], validation={'Enter all 6 digits.': lambda value: len(value) == 6}) \
                .without_auto_validation() \
                .props('aria-label="Verification code"') \
                .classes('**:data-[slot=input-otp-slot]:h-11 **:data-[slot=input-otp-slot]:text-xl')
            otp.on('keydown.enter', verify)
        with ui.card_actions().props('vertical'):
            ui.button('Verify', on_click=verify)
            ui.label('Having trouble signing in? Contact support.').classes('text-sm opacity-60')


doc.text('Behavior', '''
    The slots are drawn around one native input with `autocomplete="one-time-code"`,
    so that browsers can fill in a code received by SMS.

    Use the arrow keys, Home and End to move between the slots.
    Typing over a filled slot replaces its character.
    `on_complete` is called when the last missing character is entered, typed or pasted.
    It is not called when the value is set from Python, or when a character of a full code is replaced.

    Props like `autofocus`, `readonly`, `dense`, `square`, `rounded` and `filled` are supported.
    Events like `keydown.enter` or `focus` reach the native input.
''')

doc.reference(ui.input_otp)
