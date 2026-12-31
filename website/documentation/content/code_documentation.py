from sleekpy import ui

from . import doc


@doc.demo(ui.code)
def main_demo() -> None:
    ui.code('''
        from sleekpy import ui

        ui.label('Code inception!')

        ui.run()
    ''').classes('w-full')


doc.reference(ui.code)
