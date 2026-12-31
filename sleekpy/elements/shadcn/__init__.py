from pathlib import Path

from ...dependencies import compute_key, register_esm

_DIST = Path(__file__).parent / 'dist'
_MAX_TIME = max(path.stat().st_mtime for path in _DIST.iterdir())

register_esm('sleekpy-shadcn', _DIST, max_time=_MAX_TIME)

STYLE_PATH = f'esm/{compute_key(_DIST, max_time=_MAX_TIME)}/style.css'
