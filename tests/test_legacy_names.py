import re

import httpx2
import pytest
from selenium.webdriver.common.by import By
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import PlainTextResponse

from sleekpy import app, ui
from sleekpy.testing import Screen


def test_app_made_for_nicegui(screen: Screen):
    screen.ui_run_kwargs['legacy_names'] = True

    class AuthMiddleware(BaseHTTPMiddleware):
        async def dispatch(self, request, call_next):
            if request.url.path == '/' or request.url.path.startswith('/_nicegui'):
                return await call_next(request)
            return PlainTextResponse('login required', status_code=401)

    app.add_middleware(AuthMiddleware)

    @ui.page('/')
    def page():
        ui.add_css('''
            .nicegui-content { padding: 7px; }
            .custom { --nicegui-default-gap: 3px; }
        ''')
        ui.query('.nicegui-content').classes('bg-red-500')
        with ui.card().classes('custom', remove='nicegui-card'):
            ui.label('plain')
        with ui.column().classes('custom') as column:
            ui.label('column')
        assert 'nicegui-column' in column.classes
        ui.button('Click', on_click=lambda: ui.notify('Clicked'))

    screen.open('/')
    screen.click('Click')
    screen.should_contain('Clicked')
    content = screen.selenium.find_element(By.CLASS_NAME, 'sleekpy-content')
    assert content.value_of_css_property('padding') == '7px'
    assert 'bg-red-500' in (content.get_attribute('class') or '')
    assert not screen.selenium.find_elements(By.CLASS_NAME, 'sleekpy-card')
    column = screen.selenium.find_element(By.CLASS_NAME, 'sleekpy-column')
    assert column.value_of_css_property('row-gap') == '3px'


@pytest.mark.parametrize('legacy_names', [True, False])
def test_names_in_the_browser(screen: Screen, legacy_names: bool):
    screen.ui_run_kwargs['legacy_names'] = legacy_names

    @ui.page('/')
    def page():
        with ui.card():
            ui.button('Click', on_click=lambda: ui.notify('Clicked'))
        with ui.expansion('Expansion', value=True):
            ui.markdown('text')
        with ui.scene() as scene:
            scene.box()
        ui.upload()
        ui.image('tests/media/test1.jpg')

    screen.open('/')
    screen.click('Click')
    screen.should_contain('Clicked')
    screen.wait(1.0)
    dom = screen.selenium.page_source
    source = httpx2.get(f'http://localhost:{Screen.PORT}/', timeout=5)
    urls = screen.selenium.execute_script('return performance.getEntriesByType("resource").map(e => e.name)')
    visible = ' '.join([dom, source.text, str(source.headers), *urls])
    visible = visible.replace('nicegui-highcharts', '')  # the name of a separate package, if it is installed
    assert 'sleekpy-content' in dom
    matches = re.findall('.{30}nicegui.{30}', visible, re.IGNORECASE)
    assert bool(matches) is legacy_names, matches[:5]


def test_warning_about_old_names(screen: Screen):
    @ui.page('/')
    def page():
        ui.query('.nicegui-content').classes('bg-red-500')
        ui.label('Hello')

    screen.open('/')
    screen.should_contain('Hello')
    screen.assert_py_logger('WARNING', re.compile('pass `legacy_names=True` to `ui.run`'))
