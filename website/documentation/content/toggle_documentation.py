from nicegui import ui

from . import doc


@doc.demo(ui.toggle)
def main_demo() -> None:
    toggle1 = ui.toggle([1, 2, 3], value=1)
    toggle2 = ui.toggle({1: 'A', 2: 'B', 3: 'C'}).bind_value(toggle1, 'value')


@doc.demo('Variants', '''
    The `variant` parameter defines the look of the toggle.
    "outline" joins the options in a box with a border. This is the default.
    "default" is the name of the plain look in shadcn: It has no border and only highlights the selected option.
''')
def variants() -> None:
    ui.toggle(['Day', 'Week', 'Month'], value='Week')
    ui.toggle(['Day', 'Week', 'Month'], value='Week', variant='default')


@doc.demo('Clearable', '''
    With `clearable=True` the user can click the selected option again to clear the selection.
    The value is `None` then.
''')
def clearable() -> None:
    toggle = ui.toggle(['Small', 'Medium', 'Large'], value='Medium', clearable=True)
    ui.label().bind_text_from(toggle, 'value', lambda value: f'Value: {value}')


@doc.demo('Sizes and width', '''
    Set the prop "size" to "xs", "sm", "md" or "lg".
    With the prop "spread" the toggle fills the available width and all options are equally wide.

    If there is not enough space for all options, they wrap into multiple lines.
''')
def sizes_and_width() -> None:
    ui.toggle(['A', 'B', 'C'], value='A').props('size=xs')
    ui.toggle(['A', 'B', 'C'], value='A').props('size=lg')
    ui.toggle(['A', 'B', 'C'], value='A').props('spread')
    ui.toggle([f'Month {i}' for i in range(1, 13)], value='Month 1')


@doc.demo('Colors', '''
    The prop "toggle-color" sets the color of the selected option and "color" the color of all others.
    Use "toggle-text-color" and "text-color" for the text.
    These props accept Quasar colors like "green-8".
    "primary" is the primary color of the shadcn theme.

    In combination with the props "flat" or "outline", the colors apply to the text instead of the background.
''')
def colors() -> None:
    ui.toggle(['On', 'Off'], value='On').props('toggle-color=primary')
    ui.toggle(['On', 'Off'], value='On').props('toggle-color=green-8')
    ui.toggle(['On', 'Off'], value='On').props('outline toggle-color=green-8')


@doc.demo('Icons and disabled options', '''
    Like in Quasar's [QBtnToggle](https://quasar.dev/vue-components/button-toggle),
    an option can have more properties than a label, e.g. "icon", "icon-right" or "disable".
    Pass the options as a JavaScript expression with the prop ":options" to use them.
    The "value" of an option is its index in the list of Python options.

    Give options without a label an `aria-label`, because screen readers can't derive a name from the icon.

    Options with "href", "to" or "loading" have no shadcn look yet.
    If there is such an option, the whole toggle is rendered by Quasar.
''')
def icons() -> None:
    toggle = ui.toggle(['left', 'center', 'right'], value='left')
    toggle.props[':options'] = '''[
        {value: 0, icon: 'format_align_left', 'aria-label': 'Left'},
        {value: 1, icon: 'format_align_center', 'aria-label': 'Center'},
        {value: 2, icon: 'format_align_right', 'aria-label': 'Right', disable: true},
    ]'''
    ui.label().bind_text_from(toggle, 'value')


doc.reference(ui.toggle)
