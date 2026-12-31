"""Names which apps made for NiceGUI rely on, next to the ones of SleekPy.

SleekPy uses its own names and understands the old ones.
The browser gets the old names only if ``legacy_names=True`` is passed to ``ui.run`` or ``ui.run_with``.
"""
import os
import re
from collections.abc import Iterable

from . import core, helpers

INTERNAL_PATH = '/_sleekpy'
LEGACY_INTERNAL_PATH = '/_nicegui'


def public_path(path: str) -> str:
    """Return the URL path a browser should use for an internal route."""
    if core.app.config.legacy_names and _is_below(path, INTERNAL_PATH):
        return LEGACY_INTERNAL_PATH + path[len(INTERNAL_PATH):]
    return path


def internal_path(path: str) -> str:
    """Return the path of the internal route which is meant by the given URL path."""
    if _is_below(path, LEGACY_INTERNAL_PATH):
        return INTERNAL_PATH + path[len(LEGACY_INTERNAL_PATH):]
    return path


def _is_below(path: str, internal: str) -> bool:
    return path == internal or path.startswith((f'{internal}/', f'{internal}_ws/'))


def to_current(name: str) -> str:
    """Return the current name of a CSS class or JavaScript module."""
    return 'sleekpy-' + name[len('nicegui-'):] if name.startswith('nicegui-') else name


def with_legacy(names: Iterable[str]) -> list[str]:
    """Return the names, followed by the old ones if they are turned on."""
    names = list(names)
    if core.app.config.legacy_names:
        names += ['nicegui-' + name[len('sleekpy-'):] for name in names if name.startswith('sleekpy-')]
    return names


def get_env(name: str) -> str | None:
    """Return the environment variable ``SLEEKPY_<name>``, or ``NICEGUI_<name>`` if there is only the old one."""
    return os.environ.get(f'SLEEKPY_{name}', os.environ.get(f'NICEGUI_{name}'))


def warn_about_legacy_names(*texts: str) -> None:
    """Log a warning if the content of a page uses old names which the browser does not get."""
    if not core.app.config.legacy_names and any(re.search(r'\.nicegui-\w|--nicegui-\w', text) for text in texts):
        helpers.warn_once('The page uses names of NiceGUI like ".nicegui-content", which have no effect. '
                          'Use the ones of SleekPy like ".sleekpy-content", or pass `legacy_names=True` to `ui.run`.')
