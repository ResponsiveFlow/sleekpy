"""Names which apps made for NiceGUI rely on, next to the ones of SleekPy.

SleekPy uses its own names and understands the old ones.
In the browser, the old names are visible unless ``legacy_names=False`` is passed to ``ui.run`` or ``ui.run_with``.
"""
import os
from collections.abc import Iterable

from . import core

INTERNAL_PATH = '/_sleekpy'
LEGACY_INTERNAL_PATH = '/_nicegui'  # the routes are registered with this path, see ``InternalPathMiddleware``


def public_path(path: str) -> str:
    """Return the URL path a browser should use for an internal route."""
    if core.app.config.legacy_names or not path.startswith(LEGACY_INTERNAL_PATH):
        return path
    return INTERNAL_PATH + path[len(LEGACY_INTERNAL_PATH):]


def internal_path(path: str) -> str:
    """Return the path of the internal route which is meant by the given URL path."""
    if path.startswith((f'{INTERNAL_PATH}/', f'{INTERNAL_PATH}_ws/')):
        return LEGACY_INTERNAL_PATH + path[len(INTERNAL_PATH):]
    return path


def to_current(name: str) -> str:
    """Return the current name of a CSS class or JavaScript module."""
    return 'sleekpy-' + name[len('nicegui-'):] if name.startswith('nicegui-') else name


def with_legacy(names: Iterable[str]) -> list[str]:
    """Return the names, followed by the old ones unless they are turned off."""
    names = list(names)
    if core.app.config.legacy_names:
        names += ['nicegui-' + name[len('sleekpy-'):] for name in names if name.startswith('sleekpy-')]
    return names


def get_env(name: str) -> str | None:
    """Return the environment variable ``SLEEKPY_<name>``, or ``NICEGUI_<name>`` if there is only the old one."""
    return os.environ.get(f'SLEEKPY_{name}', os.environ.get(f'NICEGUI_{name}'))
