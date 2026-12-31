from sleekpy import ui

from . import doc


@doc.demo(ui.skeleton)
def skeleton():
    ui.skeleton().classes('w-full')


@doc.demo('Types', '''
    The `type` parameter gives the placeholder the shape of the element which will take its place.
    The types are named after Quasar's elements, but have the size of the NiceGUI element.
    For example, "QBtn" is as high as a button and "QInput" as high as an input.
    Other types are "text", "rect", "circle", "QBadge", "QChip", "QToolbar", "QRadio", "QSlider" and "QRange".
    Text and rectangles have no width of their own, so set one in a column or row.
''')
def types():
    with ui.row(align_items='center'):
        ui.skeleton('QAvatar')
        with ui.column().classes('gap-1'):
            ui.skeleton('text').classes('w-40')
            ui.skeleton('text').classes('w-24')
    with ui.row(align_items='center'):
        ui.skeleton('QBtn')
        ui.skeleton('QCheckbox')
        ui.skeleton('QToggle')
        ui.skeleton('QBadge')
    ui.skeleton('QInput').classes('w-64')


@doc.demo('Animation', '''
    The `animation` parameter can be "pulse" (default), "wave", "pulse-x", "pulse-y", "fade", "blink" or "none".
    The `animation_speed` parameter is the duration of one cycle in seconds.
    There is no animation if the user has asked the system to reduce motion.
''')
def animations():
    for animation in ['pulse', 'wave', 'pulse-x', 'pulse-y', 'fade', 'blink', 'none']:
        with ui.row(align_items='center'):
            ui.label(animation).classes('w-16')
            ui.skeleton(animation=animation, width='12rem', height='1.5rem')


@doc.demo('Shape and size', '''
    Set `square` to remove the rounded corners and `bordered` to add a border.
    Use `width` and `height`, or `size` for both at once.
    Tailwind classes work too.
''')
def shapes():
    with ui.row(align_items='center'):
        ui.skeleton(square=True, bordered=True, width='6rem', height='3rem')
        ui.skeleton(size='3rem')
        ui.skeleton().classes('h-12 w-24 rounded-full')


@doc.demo('YouTube Skeleton', '''
    Here is an example skeleton for a YouTube video.
''')
def youtube_skeleton():
    with ui.card().tight().classes('w-full'):
        ui.skeleton(square=True, height='150px', width='100%')
        with ui.card_section().classes('w-full'):
            ui.skeleton('text').classes('text-subtitle1')
            ui.skeleton('text').classes('text-subtitle1 w-1/2')
            ui.skeleton('text').classes('text-caption')


doc.reference(ui.skeleton)
