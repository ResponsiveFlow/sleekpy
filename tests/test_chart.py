from typing import Any

import pytest
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.common.by import By

from nicegui import events, ui
from nicegui.testing import Screen

DATA = [{'month': 'Jan', 'desktop': 186, 'mobile': 80}, {'month': 'Feb', 'desktop': 305, 'mobile': 200}]


def description(screen: Screen, chart: ui.chart) -> str:
    return screen.find_element(chart).find_element(By.CSS_SELECTOR, '[role=img]').get_attribute('aria-label') or ''


def test_data_is_drawn_and_updated(screen: Screen):
    charts: list[ui.chart] = []

    @ui.page('/')
    def page():
        charts.append(ui.chart(DATA, x='month', y={'desktop': 'Desktop'}))
        ui.button('Replace', on_click=lambda: setattr(charts[0], 'data', {'month': ['Mar'], 'desktop': [237]}))
        ui.button('Append', on_click=lambda: charts[0].data.append({'month': 'Apr', 'desktop': 73}))

    screen.open('/')
    screen.find_by_tag('canvas')
    screen.wait_for(lambda: description(screen, charts[0]) == 'Bar chart. Desktop: Jan 186, Feb 305.')
    screen.click('Replace')
    screen.wait_for(lambda: description(screen, charts[0]) == 'Bar chart. Desktop: Mar 237.')
    screen.click('Append')
    screen.wait_for(lambda: description(screen, charts[0]) == 'Bar chart. Desktop: Mar 237, Apr 73.')


@pytest.mark.parametrize('type_', ['bar', 'line', 'area', 'radar', 'pie', 'donut'])
def test_click_on_data_point(screen: Screen, type_: Any):
    charts: list[ui.chart] = []
    points: list[events.EChartPointClickEventArguments] = []

    @ui.page('/')
    def page():
        data = [{'x': name, 'y': 1} for name in ('ABC' if type_ == 'radar' else 'A')]  # a radar needs an area
        charts.append(ui.chart(data, type=type_, x='x', y='y', on_click=points.append).classes('w-96 h-64'))

    screen.open('/')
    screen.find_by_tag('canvas')
    screen.wait(1)  # the animation
    # offsets from the center which hit the single point of each type of chart
    x, y = {'bar': (0, 0), 'line': (-140, -100), 'area': (-140, -100), 'radar': (0, 0), 'pie': (40, 0),
            'donut': (80, 0)}[type_]
    ActionChains(screen.selenium).move_to_element_with_offset(screen.find_element(charts[0]), x, y).click().perform()
    screen.wait_for(lambda: bool(points))
    assert points[0].series_name in ('y', 'A')
    assert points[0].value in (1, [1, 1, 1])


@pytest.mark.parametrize('kwargs, message', [
    ({'type': 'scatter', 'y': 'y'}, 'type must be one of'),
    ({'y': 'z'}, "column 'z' not found"),
    ({'y': 'x'}, 'must contain numbers'),
    ({'y': []}, 'at least one column'),
    ({'type': 'pie', 'y': ['y', 'x']}, 'exactly one y column'),
    ({'type': 'pie', 'y': 'negative'}, 'negative value'),
    ({'type': 'line', 'y': 'y', 'horizontal': True}, 'only bar charts'),
    ({'type': 'radar', 'y': 'y', 'stacked': True}, 'cannot be stacked'),
    ({'y': 'y', 'colors': {'z': 'red'}}, 'not y columns'),
])
def test_invalid_arguments(screen: Screen, kwargs: dict, message: str):
    @ui.page('/')
    def page():
        with pytest.raises(ValueError, match=message):
            ui.chart([{'x': 'A', 'y': 1, 'negative': -1}], x='x', **kwargs)
        ui.label('done')

    screen.open('/')
    screen.should_contain('done')
