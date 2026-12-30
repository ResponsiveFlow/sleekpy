from nicegui import ui

from . import doc


@doc.auto_execute
@doc.demo('Page Layout', '''
    With [`ui.header`](page_layout#reference_for_ui_header),
    [`ui.footer`](page_layout#reference_for_ui_footer),
    [`ui.left_drawer`](page_layout#reference_for_ui_left_drawer) and
    [`ui.right_drawer`](page_layout#reference_for_ui_right_drawer) you can add additional layout elements to a page.

    - The `fixed` argument controls whether the element should scroll or stay fixed on the screen.
    - The `top_corner` and `bottom_corner` arguments indicate whether a drawer should expand to the top or bottom of the page.
    - See <https://quasar.dev/layout/header-and-footer> and <https://quasar.dev/layout/drawer> for more information about possible props.

    Drawers look like the [sidebar of shadcn/ui](https://ui.shadcn.com/docs/components/sidebar).
    A drawer which covers the page, on a narrow screen or with the prop `overlay`, looks like a sheet.
    The background is only dimmed on a narrow screen.
    Headers and footers have the background and the text color of the page.
    For a temporary panel, e.g. with a form, use [`ui.sheet`](sheet) instead.

    A thin line separates a header, footer or drawer from the page.
    A custom background covers this line.
    Use `bordered=True` to keep it visible.

    With [`ui.page_sticky`](page_layout#reference_for_ui_page_sticky) you can place an element "sticky" on the screen.

    - The `position`, `x_offset` and `y_offset` arguments control the position of the sticky element.
    - See <https://quasar.dev/layout/page-sticky> for more information.

    With [`ui.page_scroller`](page_layout#reference_for_ui_page_scroller) you can add a scroll-to-top button to the page (*added in version 3.3.0*).

    - Shares the basic arguments with [`ui.page_sticky`](page_layout#reference_for_ui_page_sticky).
    - The `scroll_offset`, `duration` and `reverse` arguments control the behavior.
    - See <https://quasar.dev/layout/page-scroller> for more information.
''')
def page_layout_demo():
    @ui.page('/page_layout')
    def page_layout():
        ui.label('CONTENT')
        [ui.label(f'Line {i}') for i in range(100)]
        with ui.header(elevated=True).classes('items-center justify-between'):
            ui.label('HEADER')
            ui.button(on_click=lambda: right_drawer.toggle(), icon='menu').props('flat')
        with ui.left_drawer(top_corner=True, bottom_corner=True).style('background-color: #d7e3f4'):
            ui.label('LEFT DRAWER')
        with ui.right_drawer(fixed=False).style('background-color: #ebf1fa').props('bordered') as right_drawer:
            ui.label('RIGHT DRAWER')
        with ui.footer():
            ui.label('FOOTER')
        with ui.page_sticky(position='bottom-left', x_offset=20, y_offset=20):
            ui.button('Sticky Button', on_click=lambda: ui.notify('Sticky Button Clicked'))
        with ui.page_scroller(position='bottom-right', x_offset=20, y_offset=20):
            ui.button('Scroll to Top')

    # @ui.page('/')
    def page():
        ui.link('show page with fancy layout', page_layout)
    page()  # HIDE


@doc.demo('Colored header and footer', '''
    Add a background class and a text color to color a header or footer.
    `bg-primary text-white` uses the primary color, which you can change with [`ui.colors`](colors).

    On a custom background the text is white by default, except on light Tailwind colors like `bg-white` or `bg-blue-100`.
    Set the text color explicitly to be sure.

    Buttons with the prop `flat` and tabs with the variant "line" take over this text color.
''')
def colored_header_demo():
    @ui.page('/colored_header')
    def colored_header():
        with ui.header().classes('bg-primary text-white items-center'):
            ui.button(on_click=lambda: ui.notify('Menu'), icon='menu').props('flat')
            ui.label('My App')
            with ui.tabs().props('variant=line'):
                ui.tab('Home')
                ui.tab('About')
        ui.label('CONTENT')
        with ui.footer().classes('bg-primary text-white'):
            ui.label('FOOTER')

    # @ui.page('/')
    def page():
        ui.link('show page with colored header', colored_header)
    page()  # HIDE


@doc.demo('Navigation in a drawer', '''
    Items in a drawer look like the menu buttons of a sidebar.
    Use the prop `active` to highlight the current page.
''')
def drawer_navigation_demo():
    @ui.page('/drawer_navigation')
    def drawer_navigation():
        with ui.header().classes('items-center'):
            ui.button(on_click=lambda: drawer.toggle(), icon='menu').props('flat')
            ui.label('My App')
        with ui.left_drawer() as drawer, ui.list().classes('w-full'):
            for title, icon in [('Dashboard', 'home'), ('Orders', 'list'), ('Settings', 'settings')]:
                with ui.item(on_click=lambda title=title: ui.notify(title)) as item:
                    with ui.item_section().props('avatar'):
                        ui.icon(icon)
                    with ui.item_section():
                        ui.item_label(title)
                if title == 'Dashboard':
                    item.props('active')
        ui.label('CONTENT')

    # @ui.page('/')
    def page():
        ui.link('show page with navigation drawer', drawer_navigation)
    page()  # HIDE


doc.reference(ui.header, title='Reference for ui.header')
doc.reference(ui.left_drawer, title='Reference for ui.left_drawer')
doc.reference(ui.right_drawer, title='Reference for ui.right_drawer')
doc.reference(ui.footer, title='Reference for ui.footer')
doc.reference(ui.page_sticky, title='Reference for ui.page_sticky')
doc.reference(ui.page_scroller, title='Reference for ui.page_scroller')
