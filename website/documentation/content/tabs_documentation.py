from sleekpy import ui

from . import doc


@doc.demo('Tabs', '''
    The elements `ui.tabs`, `ui.tab`, `ui.tab_panels`, and `ui.tab_panel` look like the
    [tabs of shadcn-vue](https://www.shadcn-vue.com/docs/components/tabs).
    They are based on Quasar's [tabs](https://quasar.dev/vue-components/tabs) and
    [tab panels](https://quasar.dev/vue-components/tab-panels), so you can use the props of these components.

    `ui.tabs` creates a container for the tabs. This could be placed in a `ui.header` for example.
    `ui.tab_panels` creates a container for the tab panels with the actual content.
    Each `ui.tab_panel` is associated with a `ui.tab` element.
''')
def main_demo() -> None:
    with ui.tabs().classes('w-full') as tabs:
        one = ui.tab('One')
        two = ui.tab('Two')
    with ui.tab_panels(tabs, value=two).classes('w-full'):
        with ui.tab_panel(one):
            ui.label('First tab')
        with ui.tab_panel(two):
            ui.label('Second tab')


@doc.demo('Variants', '''
    The `variant` parameter defines the look of the tabs.
    "default" highlights the active tab in a gray box.
    "line" underlines it and has no background.

    The variant "line" uses the text color of its surroundings, so it fits into a `ui.header`.
    It is also used if you set one of the props "indicator-color", "switch-indicator" or "narrow-indicator".
''')
def variants():
    with ui.tabs(value='Account'):
        ui.tab('Account')
        ui.tab('Password')
    with ui.tabs(variant='line', value='Account'):
        ui.tab('Account')
        ui.tab('Password')


@doc.demo('Name, label, icon', '''
    The `ui.tab` element has a `label` property that can be used to display a different text than the `name`.
    The `name` can also be used instead of the `ui.tab` objects to associate a `ui.tab` with a `ui.tab_panel`.
    Additionally each tab can have an `icon`.
    It is placed next to the label.
    Use the prop ":inline-label=false" on `ui.tabs` to place it above the label.
''')
def name_and_label():
    with ui.tabs() as tabs:
        ui.tab('h', label='Home', icon='home')
        ui.tab('a', label='About', icon='info')
    with ui.tab_panels(tabs, value='h').classes('w-full'):
        with ui.tab_panel('h'):
            ui.label('Main Content')
        with ui.tab_panel('a'):
            ui.label('Infos')


@doc.demo('Switch tabs programmatically', '''
    The `ui.tabs` and `ui.tab_panels` elements are derived from ValueElement which has a `set_value` method.
    That can be used to switch tabs programmatically.
''')
def switch_tabs():
    content = {'Tab 1': 'Content 1', 'Tab 2': 'Content 2', 'Tab 3': 'Content 3'}
    with ui.tabs() as tabs:
        for title in content:
            ui.tab(title)
    with ui.tab_panels(tabs).classes('w-full') as panels:
        for title, text in content.items():
            with ui.tab_panel(title):
                ui.label(text)

    ui.button('GoTo 1', on_click=lambda: panels.set_value('Tab 1'))
    ui.button('GoTo 2', on_click=lambda: tabs.set_value('Tab 2'))


@doc.demo('Width and alignment', '''
    By default, `ui.tabs` is as wide as its tabs.
    With the class "w-full" it fills the available width and so do the tabs.
    Set the prop "align" to "left", "center" or "right" to keep the tabs small.
    If the element is narrower than 600 pixels, the tabs fill the width anyway.
    Change this limit with the prop "breakpoint".

    If there is not enough space for all tabs, arrows for scrolling appear.
    On mobile devices you swipe instead, unless you set the prop "mobile-arrows".
''')
def width_and_alignment():
    with ui.tabs(value='A').classes('w-full'):
        ui.tab('A')
        ui.tab('B')
    with ui.tabs(value='A').classes('w-full').props('align=right breakpoint=0'):
        ui.tab('A')
        ui.tab('B')
    with ui.tabs(value='Month 1').classes('max-w-64'):
        for i in range(1, 13):
            ui.tab(f'Month {i}')


@doc.demo('Badges and disabled tabs', '''
    A tab can contain other elements like a `ui.badge` or a `ui.tooltip`.
    Call `disable()` if a tab should not be selectable.
''')
def badges_and_disabled_tabs():
    with ui.tabs(value='Inbox'):
        with ui.tab('Inbox'):
            ui.badge('3')
        with ui.tab('Drafts'):
            ui.tooltip('Messages you have not sent yet')
        ui.tab('Archive').disable()


@doc.demo('Vertical tabs with splitter', '''
    Like in [Quasar's vertical tabs example](https://quasar.dev/vue-components/tabs#vertical),
    we can combine `ui.splitter` and tab elements to create a vertical tabs layout.
''')
def vertical_tabs():
    with ui.splitter(value=30).classes('w-full h-56') as splitter:
        with splitter.before:
            with ui.tabs().props('vertical').classes('w-full') as tabs:
                mail = ui.tab('Mails', icon='mail')
                alarm = ui.tab('Alarms', icon='alarm')
                movie = ui.tab('Movies', icon='movie')
        with splitter.after:
            with ui.tab_panels(tabs, value=mail) \
                    .props('vertical').classes('size-full'):
                with ui.tab_panel(mail):
                    ui.label('Mails').classes('text-h4')
                    ui.label('Content of mails')
                with ui.tab_panel(alarm):
                    ui.label('Alarms').classes('text-h4')
                    ui.label('Content of alarms')
                with ui.tab_panel(movie):
                    ui.label('Movies').classes('text-h4')
                    ui.label('Content of movies')


doc.reference(ui.tabs, title='Reference for ui.tabs')
doc.reference(ui.tab, title='Reference for ui.tab')
doc.reference(ui.tab_panels, title='Reference for ui.tab_panels')
doc.reference(ui.tab_panel, title='Reference for ui.tab_panel')
