from sleekpy import ui

from . import doc


@doc.demo(ui.tooltip)
def tooltips_demo():
    with ui.button(icon='thumb_up'):
        ui.tooltip('I like this')


@doc.demo('Tooltip method', '''
    Instead of nesting a tooltip element inside another element, you can also use the `tooltip` method.

    Note that with this method you cannot apply additional properties (props) or styling directly to the tooltip.
    If you need custom styling or properties, nest a `ui.tooltip` element instead.
''')
def tooltip_method_demo():
    ui.label('Tooltips...').tooltip('...are shown on mouse over')


@doc.demo('Position', '''
    By default, the tooltip appears below the element.
    Use the "anchor" and "self" props to place it somewhere else:
    "anchor" is a point of the element, "self" is the point of the tooltip to put there.
    The "offset" prop is the horizontal and vertical distance in pixels, which is 8 by default.

    The tooltip moves to the opposite side if there is not enough space.
    The arrow always points to the element.
    It is hidden if the tooltip covers the element or is placed diagonally to it.
''')
def tooltip_position_demo():
    with ui.row():
        with ui.button('Top', variant='outline'):
            ui.tooltip('Above').props('anchor="top middle" self="bottom middle"')
        with ui.button('Right', variant='outline'):
            ui.tooltip('To the right').props('anchor="center right" self="center left"')
        with ui.button('Distance', variant='outline'):
            ui.tooltip('Further away').props(':offset="[0, 20]"')


@doc.demo('Styling', '''
    The tooltip is dark in light mode and light in dark mode.
    Use classes and styles to change its look.
    The arrow takes on the background and the border.

    The text color depends on the mode as well, so set it together with the background.
''')
def tooltip_styling_demo():
    with ui.row():
        with ui.button('Green', variant='outline'):
            ui.tooltip('Looks good').classes('bg-green text-white')
        with ui.button('Large', variant='outline'):
            ui.tooltip('Easy to read').classes('text-base')
        with ui.button('Border', variant='outline'):
            ui.tooltip('With a border') \
                .classes('bg-white text-black border border-gray-400')


@doc.demo('Delay', '''
    The "delay" and "hide-delay" props define how many milliseconds to wait before the tooltip appears and disappears.
''')
def tooltip_delay_demo():
    with ui.button('Wait for it...', variant='outline'):
        ui.tooltip('Here I am').props('delay=1000 hide-delay=500')


@doc.demo('Disabled buttons', '''
    Tooltips also work for disabled buttons.
    So you can explain why a button is not available.
    A disabled button can't be focused though, so this tooltip is not available to keyboard users.
''')
def tooltip_disabled_demo():
    ui.button('Publish').tooltip('Please save your changes first').disable()


@doc.demo('Tooltip with HTML', '''
    You can use HTML in tooltips by nesting a `ui.html` element.
''')
def tooltip_html_demo():
    with ui.label('HTML...'):
        with ui.tooltip():
            ui.html('<b>b</b>, <em>em</em>, <u>u</u>, <s>s</s>', sanitize=False)


@doc.demo('Tooltip with other content', '''
    Other elements like `ui.image` can also be nested inside a tooltip.
''')
def tooltip_with_other_content():
    with ui.label('Mountains...'):
        with ui.tooltip().classes('bg-transparent'):
            ui.image('https://nicegui.io/images/night/640/360').classes('w-64')


doc.text('Keyboard and screen readers', '''
    The tooltip also appears when its element gets the keyboard focus, and it disappears with the Escape key.
    While it is shown, it is linked to the element via `aria-describedby`, so screen readers can announce it.

    A tooltip should only contain additional information.
    It is no replacement for a label: Give a button without text an `aria-label`.
''')

doc.reference(ui.tooltip)
