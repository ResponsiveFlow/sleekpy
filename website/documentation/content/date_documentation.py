from sleekpy import ui

from . import doc


@doc.demo(ui.date)
def main_demo() -> None:
    ui.date(value='2023-01-01', on_change=lambda e: result.set_text(e.value))
    result = ui.label()


@doc.demo('Ranges and multiple dates', '''
    Use the "range" prop to select a range of dates, and the "multiple" prop to select several dates.
    A range is a dictionary with "from" and "to" keys.
    Both props can be combined.
''')
def range_and_multiple_demo():
    with ui.row():
        ui.date({'from': '2023-01-10', 'to': '2023-01-18'}).props('range')
        ui.date(['2023-01-03', '2023-01-12', '2023-01-27']).props('multiple')


@doc.demo('Header', '''
    The calendar has no header by default.
    It appears if you set the "title", "subtitle", "today-btn" or "landscape" prop.
    Use `:minimal="false"` to show the selected date without any of them.
''')
def header_demo():
    with ui.row():
        ui.date(value='2023-01-01').props(':minimal="false"')
        ui.date(value='2023-01-01').props('title="Holidays" today-btn')


@doc.demo('Input element with date picker', '''
    **Note:** Since version 3.3.0 you can use the [`ui.date_input`](date_input) element instead of following this demo.

    This demo shows how to implement a date picker with an input element.
    We place an icon in the input element's append slot.
    When the icon is clicked, we open a menu with a date picker.
    [QMenu](https://quasar.dev/vue-components/menu)'s "no-parent-event" prop is used
    to prevent opening the menu when clicking into the input field.
    As the menu doesn't come with a "Close" button by default, we add one for convenience.

    The date is bound to the input element's value.
    So both the input element and the date picker will stay in sync whenever the date is changed.
''')
def date_picker_demo():
    with ui.input('Date') as date:
        with ui.menu().props('no-parent-event') as menu:
            with ui.date().bind_value(date, forward=lambda v: v or ''):
                with ui.row().classes('justify-end'):
                    ui.button('Close', on_click=menu.close).props('flat')
        with date.add_slot('append'):
            ui.icon('edit_calendar').on('click', menu.open).classes('cursor-pointer')


@doc.demo('Date range input', '''
    You can use the "range" prop to select a range of dates.
    The `value` will be a dictionary with "from" and "to" keys.
    The following demo shows how to bind a date range picker to an input element,
    using the `forward` and `backward` functions to convert between the date picker's dictionary and the input string.
''')
def date_range_input():
    date_input = ui.input('Date range').classes('w-40')
    ui.date().props('range').bind_value(
        date_input,
        forward=lambda x: f'{x["from"]} - {x["to"]}' if x else '',
        backward=lambda x: {
            'from': x.split(' - ')[0],
            'to': x.split(' - ')[1],
        } if ' - ' in (x or '') else None,
    )


@doc.demo('Date filter', '''
    This demo shows how to filter the dates in a date picker.
    In order to pass a function to the date picker, we use the `:options` property.
    The leading `:` tells NiceGUI that the value is a JavaScript expression.
''')
def date_filter():
    ui.date().props('''default-year-month=2023/01 :options="date => date <= '2023/01/15'"''')


doc.reference(ui.date)
