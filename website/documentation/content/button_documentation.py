from nicegui import ui

from . import doc


@doc.demo(ui.button)
def main_demo() -> None:
    ui.button('Click me!', on_click=lambda: ui.notify('You clicked me!'))


@doc.demo('Icons', '''
    You can also add an icon to a button.
''')
def icons() -> None:
    with ui.row():
        ui.button('demo', icon='history')
        ui.button(icon='thumb_up')
        with ui.button():
            ui.label('sub-elements')
            ui.image('https://nicegui.io/images/night/640/360') \
                .classes('rounded-full size-16 ml-4')


@doc.demo('Variants', '''
    The `variant` parameter defines the look of a button.
    Use "default" for the main action and the quieter variants for everything else.
    "destructive" is meant for actions like deleting data. It is light red; use `color='red'` for a solid red button.

    Quasar's props are translated, so existing code keeps working:
    "flat" looks like "ghost" and "outline" looks like the variant of the same name.
''')
def variants() -> None:
    with ui.row():
        ui.button('Default')
        ui.button('Secondary', variant='secondary')
        ui.button('Outline', variant='outline')
        ui.button('Ghost', variant='ghost')
        ui.button('Destructive', variant='destructive')
        ui.button('Link', variant='link')


@doc.demo('Sizes', '''
    The `size` parameter accepts "xs", "sm", "default" and "lg".
    Use "icon-xs", "icon-sm", "icon" and "icon-lg" for square buttons which contain nothing but an icon.
    Give such buttons an `aria-label`, because screen readers can't derive a name from the icon.
''')
def sizes() -> None:
    with ui.row(align_items='center'):
        ui.button('xs', size='xs')
        ui.button('sm', size='sm')
        ui.button('default')
        ui.button('lg', size='lg')
    with ui.row(align_items='center'):
        for size in ['icon-xs', 'icon-sm', 'icon', 'icon-lg']:
            ui.button(icon='add', variant='outline', size=size) \
                .props('aria-label=Add')


@doc.demo('Colors', '''
    The `color` parameter takes precedence over the colors of the variant.
    It accepts Quasar, Tailwind and CSS colors.

    Use a Quasar color like "green-8" or a [custom color](colors#custom_colors) in combination with "outline" and "ghost":
    It colors the text and the border, while Tailwind and CSS colors always fill the background.

    To change the color of all buttons at once, set the primary color as described in
    [shadcn Style](shadcn_style#theme_colors).
''')
def colors() -> None:
    with ui.row():
        ui.button('Filled', color='green-8')
        ui.button('Outline', color='green-8', variant='outline')
        ui.button('Ghost', color='green-8', variant='ghost')


@doc.demo('Await button click', '''
    Sometimes it is convenient to wait for a button click before continuing the execution.
''')
async def await_button_click() -> None:
    # @ui.page('/')
    # async def index():
    with ui.column():  # HIDE
        b = ui.button('Step')
        await b.clicked()
        ui.label('One')
        await b.clicked()
        ui.label('Two')
        await b.clicked()
        ui.label('Three')


@doc.demo('Disable button with a context manager', '''
    This showcases a context manager that can be used to disable a button for the duration of an async process.
''')
def disable_context_manager() -> None:
    from contextlib import contextmanager

    import httpx2

    @contextmanager
    def disable(button: ui.button):
        button.disable()
        try:
            yield
        finally:
            button.enable()

    async def get_slow_response(button: ui.button) -> None:
        with disable(button):
            async with httpx2.AsyncClient() as client:
                response = await client.get('https://httpbin.org/delay/1', timeout=5)
                ui.notify(f'Response code: {response.status_code}')

    ui.button('Get slow response', on_click=lambda e: get_slow_response(e.sender))


@doc.demo('Custom toggle button', '''
    As with all other elements, you can implement your own subclass with specialized logic.
    Like this red/green toggle button with an internal boolean state.
''')
def toggle_button() -> None:
    class ToggleButton(ui.button):

        def __init__(self, *args, **kwargs) -> None:
            self._state = False
            super().__init__(*args, **kwargs)
            self.on('click', self.toggle)

        def toggle(self) -> None:
            """Toggle the button state."""
            self._state = not self._state
            self.update()

        def update(self) -> None:
            with self.props.suspend_updates():
                self.props(f'color={"green" if self._state else "red"}')
            super().update()

    ToggleButton('Toggle me')


@doc.demo('Floating Action Button', '''
    A Floating Action Button (FAB) is simply a [`ui.page_sticky`](page_layout) with a button inside.
    With the "fab" prop, the button will be rounded and gets a shadow.
    Color can be freely chosen, but most often it is an accent color.
''')
def fab() -> None:
    ui.colors(accent='#6AD4DD')
    # with ui.page_sticky(x_offset=18, y_offset=18):
    with ui.row().classes('size-full justify-end items-end'):  # HIDE
        ui.button(icon='home', on_click=lambda: ui.notify('home')) \
            .props('fab color=accent')


doc.text('Expandable Floating Action Button', '''
    To create a Floating Action Button (FAB) with multiple actions that are revealed when the FAB is clicked,
    you can use [`ui.fab` and `ui.fab_action`](fab) elements,
    which are based on [Quasar's QFab component](https://quasar.dev/vue-components/floating-action-button).
''')

doc.reference(ui.button)
