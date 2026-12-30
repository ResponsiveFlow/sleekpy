from nicegui import ui

from . import doc

DATA = [
    {'month': 'Jan', 'desktop': 186, 'mobile': 80},
    {'month': 'Feb', 'desktop': 305, 'mobile': 200},
    {'month': 'Mar', 'desktop': 237, 'mobile': 120},
    {'month': 'Apr', 'desktop': 73, 'mobile': 190},
    {'month': 'May', 'desktop': 209, 'mobile': 130},
    {'month': 'Jun', 'desktop': 214, 'mobile': 140},
]


@doc.demo(ui.chart)
def main_demo() -> None:
    ui.chart([
        {'month': 'Jan', 'desktop': 186, 'mobile': 80},
        {'month': 'Feb', 'desktop': 305, 'mobile': 200},
        {'month': 'Mar', 'desktop': 237, 'mobile': 120},
    ], x='month', y={'desktop': 'Desktop', 'mobile': 'Mobile'})


@doc.demo('Line and area', '''
    Set `type` to "line" or "area".
    Areas and bars can be stacked.
''')
def line_and_area() -> None:
    ui.chart(DATA, type='line', x='month', y=['desktop', 'mobile'])
    ui.chart(DATA, type='area', x='month', y=['mobile', 'desktop'], stacked=True)


@doc.demo('Stacked and horizontal bars', '''
    Negative values point downwards, or to the left.
''')
def bars() -> None:
    ui.chart(DATA, x='month', y=['desktop', 'mobile'], stacked=True)
    ui.chart(DATA, x='month', y='desktop', horizontal=True)


@doc.demo('Pie and donut', '''
    Here `x` is the column with the names of the slices and `y` is a single column with their values.
    Negative values are not allowed.
''')
def pie_and_donut() -> None:
    data = [
        {'browser': 'Chrome', 'visitors': 275},
        {'browser': 'Safari', 'visitors': 200},
        {'browser': 'Firefox', 'visitors': 187},
    ]
    ui.chart(data, type='pie', x='browser', y='visitors')
    ui.chart(data, type='donut', x='browser', y='visitors')


@doc.demo('Radar', '''
    The categories of `x` are arranged in a circle.
    All axes share the same scale.
''')
def radar() -> None:
    ui.chart(DATA, type='radar', x='month', y=['desktop', 'mobile'])


@doc.demo('Colors and legend', '''
    The series take the CSS variables `--chart-1` to `--chart-5`, which have other values in dark mode.
    Redefine them with CSS to change the colors of all charts.
    Pass `colors` for a single chart, as a list or as a dictionary mapping columns to colors.
    CSS colors as well as Quasar and Tailwind color names work.

    The legend is shown if there are several series or slices.
    Use `legend` to show or hide it.
''')
def colors() -> None:
    ui.chart(DATA, x='month', y=['desktop', 'mobile'],
             colors={'desktop': 'primary', 'mobile': 'teal-400'}, legend=False)


@doc.demo('Updating data', '''
    Assign new data to the `data` property, or change it in place.
    The chart animates to the new values, unless the user prefers reduced motion.
''')
def update_data() -> None:
    from random import randint

    chart = ui.chart([{'day': 1, 'sales': 5}], type='line', x='day', y='sales')
    ui.button('Add day', on_click=lambda: chart.data.append({'day': len(chart.data) + 1, 'sales': randint(0, 10)}))


@doc.demo('Clicks', '''
    Pass `on_click` to react to clicks on data points.
    The event is the same as for the points of `ui.echart`.
    In a line or area chart, a click picks the closest point.
    In a radar chart, a click selects a whole series, so `e.value` is a list.
''')
def clicks() -> None:
    ui.chart(DATA, x='month', y=['desktop', 'mobile'],
             on_click=lambda e: ui.notify(f'{e.series_name} in {e.name}: {e.value}'))


@doc.demo('Size', '''
    A chart fills the available width and has an aspect ratio of 16:9.
    Set a height or a width with classes or styles.
''')
def size() -> None:
    ui.chart(DATA, x='month', y='desktop').classes('h-40')


@doc.demo('Advanced options', '''
    A chart is a `ui.echart`, so you can change its
    [ECharts options](https://echarts.apache.org/en/option.html) in the `options` dictionary.
    Changing the `data` only replaces the values and categories, your other changes are kept.
    CSS colors in the options, including CSS variables, follow the theme.
''')
def advanced_options() -> None:
    chart = ui.chart(DATA, type='line', x='month', y='desktop')
    chart.options['yAxis']['axisLabel']['show'] = False
    chart.options['series'][0]['markLine'] = {
        'data': [{'type': 'average'}],
        'lineStyle': {'color': 'var(--muted-foreground)'},
        'symbol': 'none',
        'label': {'show': False},
    }


doc.reference(ui.chart)
