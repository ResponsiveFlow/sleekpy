from nicegui import ui

from . import doc


@doc.demo(ui.linear_progress)
def main_demo() -> None:
    slider = ui.slider(min=0, max=1, step=0.01, value=0.5)
    ui.linear_progress().bind_value_from(slider, 'value')


@doc.demo('Without value label', '''
    Set `show_value=False` to hide the number.
    The bar is only 4 pixels high then, unless you set a `size`.

    A common design is to show a title and the percentage above the bar.
''')
def without_value_label() -> None:
    slider = ui.slider(min=0, max=1, step=0.01, value=0.6)
    with ui.row().classes('w-full justify-between text-sm'):
        ui.label('Uploading files')
        ui.label().bind_text_from(slider, 'value', lambda value: f'{value:.0%}')
    ui.linear_progress(show_value=False).bind_value_from(slider, 'value')


@doc.demo('Custom text on the bar', '''
    To replace the number, hide it with `show_value=False` and put your own elements into the progress bar.
    The prop `data-slot=progress-value` gives a label the look of the default one:
    It is centered, and its color changes where the bar ends, so it is always readable.
''')
def custom_text() -> None:
    slider = ui.slider(min=0, max=1, step=0.01, value=0.5)
    with ui.linear_progress(show_value=False, size='24px').bind_value_from(slider, 'value'):
        ui.label().props('data-slot=progress-value') \
            .bind_text_from(slider, 'value', lambda value: f'{value:.0%} complete')


@doc.demo('Unknown duration', '''
    Use the prop `indeterminate` while you don't know how long something takes.
    The bar moves continuously and ignores the value.
    Remove the prop as soon as there is a value to show.

    If the user prefers reduced motion, the bar pulses slowly instead of moving.
''')
def indeterminate() -> None:
    progress = ui.linear_progress(value=0.7, show_value=False).props('indeterminate')
    ui.switch('Indeterminate', value=True, on_change=lambda e:
              progress.props('indeterminate') if e.value else progress.props(remove='indeterminate'))


@doc.demo('Styling', '''
    Use the parameters `color` and `size` for the color and the height of the bar.
    More options are available as props:

    - `stripe` adds diagonal stripes.
    - `buffer` marks a second value, e.g. the part of a video which is already loaded.
    - `track-color` sets the color of the background. It is toned down to stand out from the bar.
    - `reverse` fills the bar from the other side.
    - `square` removes the round corners.
''')
def styling() -> None:
    ui.linear_progress(0.6, color='green')
    ui.linear_progress(0.6, color='#7c3aed', size='10px', show_value=False)
    ui.linear_progress(0.6, show_value=False, size='10px').props('stripe')
    ui.linear_progress(0.3, show_value=False, size='10px').props('buffer=0.7')
    ui.linear_progress(0.6, color='orange', show_value=False, size='10px').props('track-color=orange')
    ui.linear_progress(0.6, show_value=False, size='10px').props('reverse square')


@doc.demo('Frequent updates', '''
    The bar moves smoothly to a new value within 150 milliseconds.
    Set the prop `animation-speed` to use another duration in milliseconds.
    Set the prop `instant-feedback` to turn the animation off, e.g. if the value changes many times per second.
''')
def frequent_updates() -> None:
    slow = ui.linear_progress(0.25).props('animation-speed=1000')
    instant = ui.linear_progress(0.25).props('instant-feedback')

    def toggle():
        slow.value = instant.value = 1.0 - slow.value

    ui.button('Change value', on_click=toggle)


doc.reference(ui.linear_progress)
