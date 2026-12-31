# SleekPy

SleekPy is a UI framework for Python with the look of [shadcn/ui](https://ui.shadcn.com).
You write everything in Python, and the interface shows up in the browser.

```python
from sleekpy import ui

ui.button('Hello', on_click=lambda: ui.notify('Hi!'))

ui.run()
```

> [!NOTE]
> SleekPy is an early alpha version. It is not on PyPI yet, and the website [sleekpy.com](https://sleekpy.com) is not online yet.

## Try it

You need Python 3.11 or newer. In a copy of this repository:

```bash
pip install -e .
python homepage/main.py
```

Open http://localhost:8090/components to see the components.

## What is in it

- Buttons, inputs, selects, dialogs, tables, menus and many more components in the look of shadcn/ui, with light and dark mode
- Parameters like `variant` and `size` where shadcn/ui has them
- Components NiceGUI doesn't have, for example `ui.sheet`, `ui.toast`, `ui.banner` and `ui.input_otp`
- Everything else NiceGUI can do: pages, storage, bindings, events, charts, 3D scenes, testing

## Coming from NiceGUI

SleekPy is a fork of [NiceGUI](https://github.com/zauberzeug/nicegui) with the same API. Change the import and keep your code:

```diff
- from nicegui import ui
+ from sleekpy import ui
```

If your own styles, JavaScript or auth middleware use names like `nicegui-content` or `/_nicegui`, pass `legacy_names=True` to `ui.run`, or switch to `sleekpy-content` and `/_sleekpy`.

Environment variables like `NICEGUI_STORAGE_PATH`, an existing storage folder `.nicegui`, the logger `nicegui` and the fixtures for pytest work in any case.

"On Air" is not available.

The guides are part of the website: start it as described above and open http://localhost:8090/docs. For topics they don't cover, the [documentation of NiceGUI](https://nicegui.io/documentation) applies to everything except the look.

Components which are not redrawn yet are still rendered by [Quasar](https://quasar.dev).

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md). `homepage/main.py` is the website.

## License and credits

SleekPy is released under the [MIT license](LICENSE).
It is based on [NiceGUI](https://github.com/zauberzeug/nicegui), © 2021 Zauberzeug GmbH, which is also available under the MIT license. The commits of its developers are part of the history of this repository.
The design follows [shadcn/ui](https://ui.shadcn.com), and some components are based on [shadcn-vue](https://www.shadcn-vue.com).
All other dependencies are listed in [DEPENDENCIES.md](DEPENDENCIES.md).
SleekPy is an independent project and not affiliated with any of them.
