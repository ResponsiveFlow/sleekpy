from sleekpy import ui

from . import doc

doc.title('*shadcn* Style')


@doc.demo('shadcn Style', '''
    The most common elements are designed like the components of [shadcn-vue](https://www.shadcn-vue.com/):
    [`ui.button`](button), [`ui.dropdown_button`](button_dropdown), [`ui.checkbox`](checkbox), [`ui.switch`](switch),
    [`ui.radio`](radio), [`ui.input`](input), [`ui.input_otp`](input_otp), [`ui.textarea`](textarea),
    [`ui.number`](number), [`ui.select`](select), [`ui.native_select`](native_select),
    [`ui.slider`](slider), [`ui.range`](range), [`ui.card`](card), [`ui.dialog`](dialog), [`ui.sheet`](sheet),
    [`ui.menu`](menu), [`ui.context_menu`](context_menu), [`ui.menubar`](menubar),
    [`ui.navigation_menu`](navigation_menu), [`ui.popup`](popup),
    [`ui.hover_card`](hover_card), [`ui.tabs`](tabs), [`ui.tooltip`](tooltip), [`ui.table`](table),
    [`ui.badge`](badge), [`ui.toggle`](toggle), [`ui.linear_progress`](linear_progress), [`ui.notify`](notify), [`ui.toast`](toast),
    [`ui.banner`](banner),
    [`ui.notification`](notification), [`ui.date`](date), [`ui.date_input`](date_input), [`ui.time`](time),
    [`ui.time_input`](time_input), [`ui.expansion`](expansion), [`ui.pagination`](pagination),
    [`ui.breadcrumb`](breadcrumb), [`ui.separator`](separator), [`ui.avatar`](avatar), [`ui.skeleton`](skeleton),
    [`ui.spinner`](spinner), [`ui.circular_progress`](circular_progress),
    [`ui.chart`](chart), [`ui.chat_message`](chat_message), [`ui.bubble`](bubble), [`ui.marker`](marker),
    [`ui.attachment`](attachment), [`ui.questionnaire`](questionnaire)
    and [headers, footers and drawers](page_layout).

    The Python API is the same as in NiceGUI.
    Existing code keeps working, and the new parameters `variant`, `size` and `required` are optional.
''')
def main_demo() -> None:
    name = ui.input('Name', required=True).classes('w-full')
    ui.select(['Admin', 'Editor', 'Viewer'], label='Role', value='Editor') \
        .classes('w-full')
    ui.switch('Send an invitation', value=True)
    with ui.row():
        ui.button('Add', on_click=lambda: name.validate() and ui.notify('Added'))
        ui.button('Cancel', variant='outline', on_click=lambda: name.set_value(''))


@doc.demo('Variants', '''
    [`ui.button`](button) and [`ui.dropdown_button`](button_dropdown) have a `variant` and a `size`.
    The look follows the style "Nova" of shadcn.

    To use another variant for all buttons of an app, change the default with
    [`default_props`](element#default_props).

    [`ui.tabs`](tabs) can be underlined with `variant='line'`,
    and [`ui.menu_item`](menu) has the variant "destructive" for actions like deleting data.
    [`ui.badge`](badge) has the same variants as a button, and [`ui.toggle`](toggle) can be "outline" or "default".
''')
def variants() -> None:
    with ui.row():
        ui.button('Default')
        ui.button('Secondary', variant='secondary')
        ui.button('Outline', variant='outline')
        ui.button('Ghost', variant='ghost')
        ui.button('Destructive', variant='destructive')
        ui.button('Link', variant='link')


@doc.demo('Theme colors', '''
    The theme is black and white by default.
    Set the primary color with [`ui.colors`](colors) for a single page or with `app.colors` for the entire app.
    It applies to the new components as well as those which are still based on Quasar.
''')
def theme_colors() -> None:
    # ui.colors(primary='#7c3aed')
    # ui.button('Save')
    # ui.checkbox('Checked', value=True)
    # ui.slider(min=0, max=100, value=60)
    # END OF DEMO
    with ui.column().classes('w-full').style('--primary: #7c3aed; --primary-foreground: white'):
        ui.button('Save')
        ui.checkbox('Checked', value=True)
        ui.slider(min=0, max=100, value=60)


@doc.demo('Custom theme', '''
    All colors and the corner radius are CSS variables with the same names as in shadcn.
    So you can copy a theme from the [shadcn-vue website](https://www.shadcn-vue.com/themes)
    or another theme editor and add it with `ui.add_css`.
    Use `shared=True` to apply it to all pages.
    Themes for shadcn use the selector `.dark` for dark mode, which you need to replace with `.body--dark`.

    These variables are used:
    `--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--card`, `--popover`
    (each of them, except the first two, with a matching `-foreground`),
    `--destructive`, `--border`, `--input`, `--ring` and `--radius`.

    Elements which are still based on Quasar ignore these variables.
    Use `ui.colors` if the primary color should apply to them, too.
''')
def custom_theme() -> None:
    # ui.add_css('''
    #     :root {
    #         --radius: 1.25rem;
    #         --primary: oklch(0.6 0.12 185);
    #         --ring: oklch(0.7 0.12 185);
    #     }
    #     .body--dark {
    #         --primary: oklch(0.75 0.12 185);
    #     }
    # ''')
    # ui.button('Save')
    # ui.input('Name', placeholder='Round corners')
    # END OF DEMO
    with ui.column().classes('w-full') \
            .style('--radius: 1.25rem; --primary: oklch(0.6 0.12 185); --ring: oklch(0.7 0.12 185)'):
        ui.button('Save')
        ui.input('Name', placeholder='Round corners')


doc.text('Dark mode', '''
    The components follow [`ui.dark_mode`](dark_mode) and the `dark` parameter of `ui.run` and `ui.page`.
    Every color variable has a second value for dark mode.
    In your own CSS, use the selector `.body--dark` to define it.

    A primary color set with `ui.colors` is used in both modes, so choose one which is readable on black and on white.
''')


@doc.demo('Areas with another theme', '''
    The classes `theme-light` and `theme-dark` give an element and its content a fixed theme.
    The class `theme-inverted` always shows the opposite of the page.

    Menus, dialogs and other popups are placed outside of the element and follow the page.
    The same holds for components which are still drawn by Quasar.
    If you change color variables with your own CSS, set them for these classes, too.
''')
def theme_areas() -> None:
    with ui.row():
        for theme in ['theme-light', 'theme-dark', 'theme-inverted']:
            with ui.column().classes(f'{theme} p-4 rounded-xl'):
                ui.label(theme)
                ui.input('Name')
                ui.button('Save')


@doc.demo('Required fields', '''
    [`ui.input`](input#required), [`ui.textarea`](textarea#required), [`ui.number`](number#required),
    [`ui.select`](select#required), [`ui.checkbox`](checkbox#required), [`ui.switch`](switch#required)
    and [`ui.radio`](radio#required) have a `required` parameter.
    Pass `True` for a default error message in the language of the page, or a string for your own message.

    The error message appears when the user leaves the field without filling it in, or when you call `validate()`.
    When validating a form, collect the results in a list first.
    Otherwise Python stops at the first invalid field and the others show no message.
''')
def required_fields() -> None:
    fields = [
        ui.input('Name', required=True),
        ui.number('Age', required=True),
        ui.checkbox('I accept the terms', required='Please accept the terms'),
    ]

    def submit():
        if all([field.validate() for field in fields]):
            ui.notify('Saved')

    ui.button('Submit', on_click=submit)


doc.text('Icons', '''
    Icons come from [Lucide](https://lucide.dev/icons), e.g. `ui.button('Save', icon='lucide:save')`.
    The most common Material names like `icon='save'` show their Lucide equivalent.
    See [ui.icon](/documentation/icon) for details.
''')


doc.text('What still uses Quasar', '''
    The components are replaced step by step.
    All elements which are not listed at the top of this page are still based on [Quasar](https://quasar.dev/)
    and look like Material Design, e.g. `ui.chip`, `ui.tree` and `ui.stepper`.
    Quasar components in templates, like `<q-btn>` in a slot of `ui.table`, keep the look of Quasar, too.
    They can be combined freely with the new components.

    Some features of the new components are not available in the new style yet.
    An element using one of them is rendered by Quasar automatically, so it works but looks different:

    | Element                 | Rendered by Quasar with                                                                           |
    | ----------------------- | ------------------------------------------------------------------------------------------------- |
    | `ui.input`              | the props `mask`, `rules`, `debounce` and `type=file`, or `autogrow` together with `autocomplete` |
    | `ui.textarea`           | the props `mask`, `rules` and `debounce`                                                          |
    | `ui.date_input`         | the props `mask`, `rules` and `debounce`                                                          |
    | `ui.time_input`         | the props `mask`, `rules` and `debounce`                                                          |
    | `ui.number`             | the props `mask`, `rules`, `debounce` and `autogrow`                                              |
    | `ui.select`             | `with_input`, `new_value_mode`, slots for the options, and props like `behavior` and `max-values` |
    | `ui.radio`              | the props `type=checkbox` and `type=toggle`                                                       |
    | `ui.pagination`         | a custom slot `ellipsis`                                                                          |
    | `ui.spinner`            | all types except "default"                                                                        |
    | `ui.slider`, `ui.range` | the props `marker-labels`, `track-img`, `inner-track-img`, `selection-img` and `thumb-path`       |

    There are no such exceptions for the other elements.

    `ui.dialog`, `ui.sheet`, `ui.menu`, `ui.menubar`, `ui.navigation_menu`, `ui.popup`, `ui.hover_card`, `ui.tabs`,
    `ui.tooltip`, `ui.table`, `ui.notify`, `ui.date`, `ui.time`, `ui.expansion`,
    headers, footers and drawers have the new look,
    but still use Quasar for the behavior, e.g. for positioning and closing.
    That's why they support all props and options of their Quasar counterparts.
''')
