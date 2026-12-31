from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import Response
from starlette.types import ASGIApp, Receive, Scope, Send

from . import core, helpers
from .names import internal_path
from .version import __version__


class RedirectWithPrefixMiddleware(BaseHTTPMiddleware):

    async def dispatch(self, request: Request, call_next: RequestResponseEndpoint) -> Response:
        prefix = helpers.get_forwarded_prefix(request)
        response = await call_next(request)
        if 'Location' in response.headers and response.headers['Location'].startswith('/'):
            new_location = prefix + response.headers['Location']
            response.headers['Location'] = new_location
        return response


class SetCacheControlMiddleware(BaseHTTPMiddleware):

    async def dispatch(self, request: Request, call_next: RequestResponseEndpoint) -> Response:
        response = await call_next(request)
        path = internal_path(request.url.path)
        if path.startswith(f'/_sleekpy/{__version__}/') \
                and not path.startswith(f'/_sleekpy/{__version__}/dynamic_resources/'):
            response.headers['Cache-Control'] = core.app.config.cache_control_directives
        return response


class InternalPathMiddleware:
    """Serve the internal routes also below "/_nicegui", which apps made for NiceGUI may use.

    It has to be the innermost middleware, so that the others see the path which was requested by the browser.
    """

    def __init__(self, app: ASGIApp) -> None:
        self.app = app

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope['type'] in {'http', 'websocket'}:
            root_path = scope.get('root_path', '')
            path = scope['path'].removeprefix(root_path)
            if (new_path := internal_path(path)) != path:
                scope = {**scope, 'path': root_path + new_path if scope['path'] != path else new_path}
        await self.app(scope, receive, send)
