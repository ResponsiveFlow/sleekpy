import math
from collections.abc import Sequence
from decimal import Decimal
from numbers import Real
from typing import Any, Literal, Self

from ..events import EChartPointClickEventArguments, Handler
from ..observables import ObservableList
from .echart import EChart
from .mixins.color_elements import QUASAR_COLORS, TAILWIND_COLORS

_TYPES = ('bar', 'line', 'area', 'pie', 'donut', 'radar')
_MUTED = 'var(--muted-foreground)'
_GRID = 'var(--border)'


class Chart(EChart, component='chart.js', default_classes='sleekpy-chart'):

    def __init__(self,
                 data: list[dict] | dict[str, list],
                 *,
                 type: Literal['bar', 'line', 'area',  # pylint: disable=redefined-builtin
                               'pie', 'donut', 'radar'] = 'bar',
                 x: str,
                 y: str | list[str] | dict[str, str],
                 colors: list[str] | dict[str, str] | None = None,
                 stacked: bool = False,
                 horizontal: bool = False,
                 legend: bool | None = None,
                 on_click: Handler[EChartPointClickEventArguments] | None = None,
                 ) -> None:
        """Chart

        A chart in the style of the `shadcn/ui charts <https://ui.shadcn.com/charts>`_, drawn with
        `ECharts <https://echarts.apache.org/>`_.
        It is a ``ui.echart`` whose options are built from your data.
        Updates can be pushed to the chart by changing the ``data`` property.
        For anything the parameters don't cover, change the ``options`` property or use ``ui.echart``.

        The default colors are the CSS variables ``--chart-1`` to ``--chart-5``.

        :param data: list of rows like ``[{'month': 'Jan', 'desktop': 186}]`` or a dictionary of columns
        :param type: "bar" (default), "line", "area", "pie", "donut" or "radar"
        :param x: name of the column with the categories (for "pie" and "donut": with the names of the slices)
        :param y: column(s) with the values: a name, a list of names or a dictionary mapping names to labels
                  (only one column for "pie" and "donut")
        :param colors: list of colors or dictionary mapping columns (for "pie" and "donut": names) to colors,
                       given as CSS colors or Quasar or Tailwind color names
        :param stacked: whether to stack the series of a "bar", "line" or "area" chart (default: ``False``)
        :param horizontal: whether the bars of a "bar" chart are horizontal (default: ``False``)
        :param legend: whether to show the legend (default: ``None``, i.e. if there are several series or slices)
        :param on_click: callback that is invoked when a data point is clicked
        """
        if type not in _TYPES:
            raise ValueError(f'type must be one of {", ".join(map(repr, _TYPES))}, not {type!r}')
        labels = {y: y} if isinstance(y, str) else dict(y) if isinstance(y, dict) else {name: name for name in y}
        if not labels:
            raise ValueError('y must name at least one column')
        if type in ('pie', 'donut') and len(labels) != 1:
            raise ValueError(f'a {type} chart needs exactly one y column, not {len(labels)}')
        if stacked and type not in ('bar', 'line', 'area'):
            raise ValueError(f'a {type} chart cannot be stacked')
        if horizontal and type != 'bar':
            raise ValueError('only bar charts can be horizontal')
        if isinstance(colors, dict) and type not in ('pie', 'donut') and (unknown := set(colors) - set(labels)):
            raise ValueError(f'colors has keys which are not y columns: {", ".join(sorted(map(repr, unknown)))}')
        self._type = type
        self._x = x
        self._labels = labels
        self._colors = colors
        self._stacked = stacked
        self._horizontal = horizontal
        self._legend = legend
        self._data = self._to_rows(data)

        super().__init__(self._create_options(), on_point_click=on_click)
        self._apply_data()

    def on_click(self, callback: Handler[EChartPointClickEventArguments]) -> Self:  # type: ignore[override]
        """Add a callback to be invoked when a data point is clicked."""
        return self.on_point_click(callback)

    @property
    def data(self) -> list[dict]:
        """The rows shown in the chart."""
        return self._data

    @data.setter
    def data(self, value: list[dict] | dict[str, list]) -> None:
        self._data = self._to_rows(value)
        self._apply_data()

    def _to_rows(self, data: list[dict] | dict[str, list]) -> ObservableList:
        if isinstance(data, dict):
            if len({len(column) for column in data.values()}) > 1:
                raise ValueError('all columns of data must have the same length')
            data = [dict(zip(data, values, strict=True)) for values in zip(*data.values(), strict=True)]
        if not all(isinstance(row, dict) for row in data):
            raise ValueError('data must be a list of dictionaries or a dictionary of lists')
        self._validate(data)
        return ObservableList(data, on_change=self._apply_data)

    def _validate(self, rows: Sequence[dict]) -> None:
        if not rows:
            return
        columns = {key for row in rows for key in row}
        if missing := [name for name in (self._x, *self._labels) if name not in columns]:
            raise ValueError(f'column {missing[0]!r} not found in data; available: {", ".join(map(repr, columns))}')
        for index, row in enumerate(rows):
            if row.get(self._x) is None:
                raise ValueError(f'row {index} has no value in column {self._x!r}')
            for name in self._labels:
                value = row.get(name)
                if value is None:
                    continue
                if isinstance(value, bool) or not isinstance(value, (Real, Decimal)):
                    raise ValueError(f'column {name!r} must contain numbers, but row {index} has {value!r}')
                if self._type in ('pie', 'donut') and value < 0:
                    raise ValueError(f'a {self._type} chart cannot show the negative value {value} (row {index})')

    def _values(self, name: str) -> list[float | int | None]:
        values = [row.get(name) for row in self._data]
        values = [float(value) if isinstance(value, Decimal) else value for value in values]
        return [None if value is None or math.isnan(value) else value for value in values]

    def _color(self, key: str, index: int) -> str:
        color = None
        if isinstance(self._colors, dict):
            color = self._colors.get(key)
        elif self._colors:
            color = self._colors[index % len(self._colors)]
        if color is None:
            return f'var(--chart-{index % 5 + 1})'
        if color == 'primary':
            return 'var(--primary)'
        return f'class:{color}' if color in QUASAR_COLORS or color in TAILWIND_COLORS else color

    def _create_options(self) -> dict:
        legend = bool(self._legend or (self._legend is None and len(self._labels) > 1))
        options: dict[str, Any] = {
            'aria': {'enabled': True},
            'animationDuration': 500,
            'textStyle': {'fontSize': 12},
            'legend': {
                'show': legend,
                'type': 'scroll',
                'bottom': 0,
                'icon': 'roundRect',
                'itemWidth': 8,
                'itemHeight': 8,
                'itemGap': 16,
                'itemStyle': {'borderWidth': 0},
                'textStyle': {'color': 'var(--foreground)', 'fontSize': 12},
                'pageTextStyle': {'color': _MUTED},
                'pageIconColor': 'var(--foreground)',
                'pageIconInactiveColor': _GRID,
            },
            'tooltip': {
                'trigger': 'item',
                'confine': True,
                'padding': 0,
                'borderWidth': 0,
                'backgroundColor': 'transparent',
                'extraCssText': 'box-shadow: none',
            },
        }
        if self._type in ('pie', 'donut'):
            name = next(iter(self._labels))
            donut = self._type == 'donut'
            options['series'] = [{
                'type': 'pie',
                'name': self._labels[name],
                'radius': ['48%', '72%'] if donut else [0, '72%'],
                'center': ['50%', '44%' if legend else '50%'],
                'padAngle': 2 if donut else 0,
                'itemStyle': {'borderRadius': 4} if donut else {'borderColor': 'var(--background)', 'borderWidth': 1},
                'emptyCircleStyle': {'color': 'var(--muted)'},
                'label': {'show': False},
                'data': [],
            }]
            return options
        series: list[dict[str, Any]] = [
            {'type': 'line' if self._type == 'area' else self._type, 'name': label, 'color': self._color(name, i)}
            for i, (name, label) in enumerate(self._labels.items())
        ]
        options['series'] = series
        if self._type == 'radar':
            options['radar'] = {
                'indicator': [],
                'radius': '60%',
                'center': ['50%', '47%' if legend else '50%'],
                'axisNameGap': 6,
                'splitNumber': 4,
                'axisName': {'color': _MUTED, 'fontSize': 12},
                'axisLine': {'lineStyle': {'color': _GRID}},
                'splitLine': {'lineStyle': {'color': _GRID}},
                'splitArea': {'show': False},
            }
            for item in series:
                item.update(symbol='circle', symbolSize=4, lineStyle={'width': 1.5}, areaStyle={'opacity': 0.4})
            return options

        options['tooltip'].update({'trigger': 'axis', 'axisPointer': {
            'type': 'shadow' if self._type == 'bar' else 'line',
            'z': 0,  # behind the bars, which it would otherwise dim
            'shadowStyle': {'color': 'color-mix(in srgb, var(--muted) 70%, transparent)'},
            'lineStyle': {'color': _GRID, 'type': 'solid'},
        }})
        options['grid'] = {
            'top': 8,
            'right': 8 if self._type == 'bar' else 16,  # lines reach the edges, their labels stick out
            'bottom': 32 if legend else 4,
            'left': 8,
            'outerBoundsMode': 'same',
            'outerBoundsContain': 'axisLabel',
        }
        hidden: dict[str, Any] = {'axisLine': {'show': False}, 'axisTick': {'show': False}}
        axis_label = {'color': _MUTED, 'fontSize': 12, 'margin': 8, 'hideOverlap': True}
        category: dict[str, Any] = {'type': 'category', 'data': [], 'axisLabel': dict(axis_label), **hidden}
        value: dict[str, Any] = {
            'type': 'value',
            'axisLabel': dict(axis_label),
            'splitLine': {'show': not self._horizontal, 'lineStyle': {'color': _GRID}},
            **hidden,
        }
        if self._type != 'bar':
            category['boundaryGap'] = False
        if self._horizontal:
            category['inverse'] = True  # the first row is on top
            category['axisLabel'].update(width=120, overflow='truncate')
            options['xAxis'], options['yAxis'] = value, category
        else:
            category['axisLabel'].update(width=80, overflow='truncate', interval=0)
            options['xAxis'], options['yAxis'] = category, value

        for item in series:
            if self._stacked:
                item['stack'] = 'total'
            if self._type == 'bar':
                item.update(barGap='10%', barMaxWidth=64, itemStyle={'borderRadius': 0 if self._stacked else 4})
            else:
                item.update(smooth=True, smoothMonotone='x', showSymbol=False, symbol='circle', symbolSize=8,
                            lineStyle={'width': 2})
            if self._type == 'area':
                color = item['color']
                item['areaStyle'] = {'opacity': 1, 'color': {
                    'type': 'linear', 'x': 0, 'y': 0, 'x2': 0, 'y2': 1,
                    'colorStops': [
                        {'offset': offset, 'color': color, 'alpha': alpha}
                        for offset, alpha in ((0.05, 0.7), (0.95, 0.1))
                    ],
                }}
        return options

    def _describe(self) -> str:
        """Describe the chart for screen readers."""
        names = [str(row[self._x]) for row in self._data]
        parts = []
        for column, label in self._labels.items():
            values = [f'{name} {"no value" if value is None else value}'
                      for name, value in zip(names, self._values(column), strict=True)]
            more = f' and {len(values) - 20} more' if len(values) > 20 else ''
            parts.append(f'{label}: {", ".join(values[:20]) or "no data"}{more}.')
        return f'{self._type.capitalize()} chart. {" ".join(parts)}'

    def _apply_data(self) -> None:
        self._validate(self._data)
        self.options['aria']['label'] = {'description': self._describe()}
        names = [row[self._x] for row in self._data]
        series = self.options['series']
        if self._type in ('pie', 'donut'):
            column = next(iter(self._labels))
            series[0]['data'] = [
                {'name': str(name), 'value': value, 'itemStyle': {'color': self._color(str(name), i)}}
                for i, (name, value) in enumerate(zip(names, self._values(column), strict=True))
            ]
            if self._legend is None:
                self.options['legend']['show'] = len(names) > 1
        elif self._type == 'radar':
            values = [self._values(column) for column in self._labels]
            numbers = [value for column in values for value in column if value is not None]
            maximum = _nice_ceil(max(numbers, default=0)) or (0 if min(numbers, default=0) < 0 else 1)
            minimum = -_nice_ceil(-min(numbers, default=0))
            self.options['radar']['indicator'] = [
                {'name': str(name), 'min': minimum, 'max': maximum} for name in names
            ] or [{'name': ''}] * 3
            for item, column_values in zip(series, values, strict=False):
                item['data'] = [{'name': item['name'], 'value': column_values}] if names else []
        else:
            self.options['yAxis' if self._horizontal else 'xAxis']['data'] = names
            values = [self._values(column) for column in self._labels]
            for item, column_values in zip(series, values, strict=False):
                item['data'] = column_values
                if self._type != 'bar':
                    # a point between two gaps has no line which shows it
                    padded = [None, *column_values, None]
                    item['showSymbol'] = any(
                        value is not None and before is None and after is None
                        for before, value, after in zip(padded, padded[1:], padded[2:], strict=False)
                    )
            if self._stacked and self._type == 'bar':
                self._round_stacks(series, values)
        self.update()

    def _round_stacks(self, series: list[dict], values: list[list]) -> None:
        """Round only the outer ends of each stack of bars."""
        # corners are top-left, top-right, bottom-right, bottom-left
        above, below = ([0, 4, 4, 0], [4, 0, 0, 4]) if self._horizontal else ([4, 4, 0, 0], [0, 0, 4, 4])
        for column, stack in enumerate(zip(*values, strict=True)):
            positive = [i for i, value in enumerate(stack) if value is not None and value > 0]
            negative = [i for i, value in enumerate(stack) if value is not None and value < 0]
            radii: dict[int, list[int]] = {i: [0, 0, 0, 0] for i in range(len(stack))}
            for indices, end, start in ((positive, above, below), (negative, below, above)):
                if indices:
                    radii[indices[-1]] = list(end)
                    if not (positive and negative):  # otherwise the stacks meet at the baseline
                        radii[indices[0]] = [a or b for a, b in zip(radii[indices[0]], start, strict=True)]
            for i, value in enumerate(stack):
                if value is not None:
                    series[i]['data'][column] = {'value': value, 'itemStyle': {'borderRadius': radii[i]}}


def _nice_ceil(value: float) -> float:
    """Round a positive number up to a "nice" one; other numbers yield 0."""
    if value <= 0:
        return 0
    magnitude = 10 ** math.floor(math.log10(value))
    return next(step * magnitude for step in (1, 2, 2.5, 5, 10) if step * magnitude >= value)
