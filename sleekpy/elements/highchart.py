import sys

from .. import events, helpers, optional_features, ui
from ..element import Element
from .markdown import Markdown

# The external package is written for NiceGUI, so its imports have to lead to this package while it is loaded.
_ALIASES = {'nicegui': sys.modules[ui.__name__.split('.', maxsplit=1)[0]], 'nicegui.events': events, 'nicegui.ui': ui}
_originals = {name: sys.modules.get(name) for name in _ALIASES}
sys.modules.update(_ALIASES)
try:
    from nicegui_highcharts import highchart
    optional_features.register('highcharts')
    __all__ = ['highchart']
except ImportError:
    class highchart(Element):  # type: ignore[no-redef]
        def __init__(self, *args, **kwargs) -> None:  # pylint: disable=unused-argument
            """Highcharts chart

            An element to create a chart using `Highcharts <https://www.highcharts.com/>`_.
            Updates can be pushed to the chart by changing the ``options`` property.

            Due to Highcharts' restrictive license, this element is not part of the standard SleekPy package.
            It is maintained in a `separate repository <https://github.com/zauberzeug/nicegui-highcharts/>`_
            and can be installed with ``pip install sleekpy[highcharts]``.
            """
            super().__init__()
            Markdown('Highcharts is not installed. Please run `pip install sleekpy[highcharts]`.')
            helpers.warn_once('Highcharts is not installed. Please run "pip install sleekpy[highcharts]".')
finally:
    for _name, _module in _originals.items():
        if _module is None:
            del sys.modules[_name]
        else:
            sys.modules[_name] = _module
