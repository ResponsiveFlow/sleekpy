from nicegui import ui

from . import doc


@doc.demo(ui.time_input)
def main_demo() -> None:
    time = ui.time_input('Time', value='12:30')
    ui.label().bind_text_from(time, 'value', lambda v: f'time: {v}')


@doc.demo('Customizing the picker', '''
    The input looks and behaves like [`ui.input`](input).
    The attributes ``button``, ``menu`` and ``picker`` give access to the clock button, the menu and the [`ui.time`](time).
    For example, you can show a 24-hour clock.
''')
def picker_demo() -> None:
    time = ui.time_input('Time', value='18:30')
    time.picker.props('format24h now-btn')


doc.reference(ui.time_input)
