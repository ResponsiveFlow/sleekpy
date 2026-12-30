from nicegui import ui

from . import doc


@doc.demo(ui.circular_progress)
def main_demo() -> None:
    slider = ui.slider(min=0, max=1, step=0.01, value=0.5)
    ui.circular_progress().bind_value_from(slider, 'value')


@doc.demo('Nested Elements', '''
    You can put any element like icon, button etc inside a circular progress using the `with` statement.
    Just make sure it fits the bounds and disable the default behavior of showing the value.
''')
def icon() -> None:
    with ui.row().classes('items-center m-auto'):
        with ui.circular_progress(value=0.1, show_value=False) as progress:
            ui.button(
                icon='star',
                on_click=lambda: progress.set_value(progress.value + 0.1)
            ).props('flat round')
        ui.label('click to increase progress')


@doc.demo('Unknown duration', '''
    Use the prop `indeterminate` while you don't know how long something takes.
    The ring turns continuously and ignores the value.

    If the user prefers reduced motion, it turns more slowly.
''')
def indeterminate() -> None:
    ui.circular_progress(show_value=False).props('indeterminate')


@doc.demo('Styling', '''
    Use the parameters `color` and `size` for the color and the diameter.
    The `size` is a CSS size like "100px", or one of "xs", "sm", "md", "lg" and "xl".
    More options are available as props:

    - `thickness` is the width of the ring relative to its radius (default: 0.2).
    - `track-color` sets the color of the rest of the ring. Use "transparent" to hide it.
    - `center-color` fills the inside.
    - `font-size` sets the size of the text inside, relative to the diameter, e.g. "0.3em".
      It does not change the size of the value label.
    - `reverse` runs counterclockwise, and `angle` rotates the start point.
    - `:rounded=false` removes the round ends.
''')
def styling() -> None:
    with ui.row().classes('items-center'):
        ui.circular_progress(0.6, size='80px', color='green')
        ui.circular_progress(0.6, size='80px', color='#7c3aed').props('thickness=0.4')
        ui.circular_progress(0.6, size='80px', color='orange').props('track-color=orange-2')
        ui.circular_progress(0.6, size='80px').props('reverse angle=90 :rounded=false')


@doc.demo('Frequent updates', '''
    The ring moves smoothly to a new value within 150 milliseconds.
    Set the prop `animation-speed` to use another duration in milliseconds.
    Set the prop `instant-feedback` to turn the animation off, e.g. if the value changes many times per second.
''')
def frequent_updates() -> None:
    with ui.row():
        slow = ui.circular_progress(0.25).props('animation-speed=1000')
        instant = ui.circular_progress(0.25).props('instant-feedback')

    def toggle():
        slow.value = instant.value = 1.0 - slow.value

    ui.button('Change value', on_click=toggle)


doc.reference(ui.circular_progress)
