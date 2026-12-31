from sleekpy import ui

from . import doc


@doc.demo(ui.switch)
def main_demo() -> None:
    switch = ui.switch('switch me')
    ui.label('Switch!').bind_visibility_from(switch, 'value')


@doc.demo('Handle User Interaction', '''
    The `on_change` function passed via parameter will be called when the switch is clicked
    *and* when the value changes via `set_value` call.
    To execute a function only when the user interacts with the switch, you can use the generic `on` method.
''')
def user_interaction():
    with ui.row():
        s1 = ui.switch(on_change=lambda e: ui.notify(str(e.value)))
        ui.button('set value', on_click=lambda: s1.set_value(not s1.value))
    with ui.row():
        s2 = ui.switch().on('click', lambda e: ui.notify(str(e.sender.value)))
        ui.button('set value', on_click=lambda: s2.set_value(not s2.value))


@doc.demo('Icons and color', '''
    The `icon` prop puts an icon on the thumb.
    Use `checked-icon` and `unchecked-icon` to distinguish both states.
    The `color` prop changes the color of the active switch.
''')
def icons_and_color():
    ui.switch('Alarm', value=True).props('icon=alarm')
    ui.switch('Sound', value=True) \
        .props('checked-icon=volume_up unchecked-icon=volume_off')
    ui.switch('Eco mode', value=True).props('color=green')


@doc.demo('Required', '''
    Set `required=True` if the switch must be on.
    The error message appears when the user leaves the element without turning it on,
    or when you call `validate()`, which returns whether the element is valid.
    Pass a string to replace the default error message.
''')
def required():
    switch = ui.switch('Safety cover closed', required='Close the cover first')
    ui.button('Start', on_click=lambda: switch.validate() and ui.notify('Started'))


doc.reference(ui.switch)
