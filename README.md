# SleekPy

SleekPy is a UI framework for Python with the look of [shadcn/ui](https://ui.shadcn.com).
You write everything in Python, and the interface shows up in the browser.

```python
from sleekpy import ui

ui.button('Hello', on_click=lambda: ui.notify('Hi!'))

ui.run()
```

The website will be [sleekpy.com](https://sleekpy.com). The package is not published yet.

## Coming from NiceGUI

SleekPy is a fork of [NiceGUI](https://github.com/zauberzeug/nicegui) with the same API. Change the import and keep your code:

```diff
- from nicegui import ui
+ from sleekpy import ui
```

Everything your app may rely on still works by its old name: CSS classes like `nicegui-content`, environment variables like `NICEGUI_STORAGE_PATH`, an existing storage folder `.nicegui`, the logger `nicegui` and the fixtures for pytest.
For a new app, or once you have switched to names like `sleekpy-content`, pass `legacy_names=False` to `ui.run`, and the browser gets only the names of SleekPy.

"On Air" is not available.

Components which are not redrawn yet are still rendered by [Quasar](https://quasar.dev).

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md). The page `demo/shadcn_components.py` shows the components, `homepage/main.py` is the new website.

## License and credits

SleekPy is released under the [MIT license](LICENSE).
It is based on [NiceGUI](https://github.com/zauberzeug/nicegui), © 2021 Zauberzeug GmbH, which is also available under the MIT license.
The design follows [shadcn/ui](https://ui.shadcn.com), and some components are based on [shadcn-vue](https://www.shadcn-vue.com).
All other dependencies are listed in [DEPENDENCIES.md](DEPENDENCIES.md).
SleekPy is an independent project and not affiliated with any of them.
