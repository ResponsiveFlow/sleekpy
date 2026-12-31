from typing import TYPE_CHECKING

from ...dependencies import setup_esm_package

__getattr__, __dir__ = setup_esm_package(__file__, __name__, 'sleekpy-aggrid', {'AgGrid': '.aggrid'})
__all__ = ['AgGrid']

if TYPE_CHECKING:
    from .aggrid import AgGrid
