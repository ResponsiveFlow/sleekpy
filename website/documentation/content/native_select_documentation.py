from nicegui import ui

from . import doc


@doc.demo(ui.native_select)
def main_demo() -> None:
    select1 = ui.native_select([1, 2, 3], value=1)
    select2 = ui.native_select({1: 'One', 2: 'Two', 3: 'Three'}).bind_value(select1, 'value')


@doc.demo('Groups', '''
    Pass a dictionary of lists or dictionaries to group the options.
    Its keys are the headings of the groups.
    Entries with any other value are options outside of a group.
''')
def groups():
    ui.native_select({
        'Fruits': ['Apple', 'Banana'],
        'Vegetables': {'c': 'Carrot', 'p': 'Potato'},
        'other': 'Something else',
    }, label='Food', value='Apple', on_change=lambda e: ui.notify(e.value)).classes('w-48')


@doc.demo('Placeholder and required', '''
    The `placeholder` is shown while the value is `None`.
    Without a placeholder the select is empty then.

    Set `required=True` if an option must be selected, or pass an error message.
    See [`ui.input`](input#required) for more details.
''')
def placeholder_and_required():
    country = ui.native_select(['Italy', 'Germany', 'France'], label='Country',
                               placeholder='Choose a country', required='Please choose a country').classes('w-48')
    ui.button('Next', on_click=lambda: country.validate() and ui.notify(country.value))


@doc.demo('Size', '''
    With `size='sm'` the select is 28 pixels high instead of 32.
''')
def size():
    with ui.row().classes('items-center'):
        ui.native_select(['Default'], value='Default')
        ui.native_select(['Small'], value='Small', size='sm')


@doc.demo('Native select or select', '''
    `ui.native_select` is a plain HTML `<select>`.
    The list of options is drawn by the browser or operating system.
    This is simple and works best on phones.

    [`ui.select`](select) draws its own list.
    Use it for multiple selection, filtering, chips or custom options and styling.
''')
def comparison():
    fruits = ['Apple', 'Banana', 'Cherry']
    with ui.row():
        ui.native_select(fruits, label='Native select', value='Apple').classes('w-40')
        ui.select(fruits, label='Select', value='Apple').classes('w-40')


doc.reference(ui.native_select)
