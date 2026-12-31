#!/usr/bin/env python3
"""Demo of the shadcn-style components next to those which are still rendered by Quasar."""
import asyncio

from sleekpy import ui

VARIANTS = ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link']


def section(title: str, description: str = '') -> ui.row:
    with ui.column().classes('w-full gap-3'):
        with ui.column().classes('gap-0'):
            ui.label(title).classes('text-base font-semibold')
            if description:
                ui.label(description).classes('text-sm opacity-60')
        return ui.row().classes('items-center gap-3')


@ui.page('/')
def page() -> None:
    ui.page_title('Components in the look of shadcn')
    dark = ui.dark_mode(False)

    with ui.column().classes('w-full max-w-3xl mx-auto p-6 gap-10'):
        with ui.row().classes('w-full items-center justify-between'):
            ui.label('Components in the look of shadcn').classes('text-2xl font-semibold tracking-tight')
            ui.button('Theme', icon='dark_mode', on_click=dark.toggle, variant='outline', size='sm').mark('theme')

        with section('Variants'):
            for variant in VARIANTS:
                ui.button(variant.capitalize(), variant=variant)

        with section('Sizes'):
            for size in ['xs', 'sm', 'default', 'lg']:
                ui.button(size, size=size)
            for size in ['icon-xs', 'icon-sm', 'icon', 'icon-lg']:
                ui.button(icon='add', size=size, variant='outline').props(f'aria-label="{size}"')

        with section('Icons and content'):
            ui.button('Save', icon='save')
            ui.button('Next', variant='outline').props('icon-right=arrow_forward')
            ui.button(icon='delete', variant='destructive').props('aria-label=Delete').tooltip('Delete')
            with ui.button(variant='secondary'):
                ui.label('With a badge')
                ui.badge('3')

        with section('Lucide icons', 'Common Material names show the Lucide drawing; "material:" brings the original back.'):
            for name in ['lucide:house', 'lucide:party-popper', 'home', 'material:home', 'star', 'star_border']:
                with ui.column().classes('items-center gap-1'):
                    ui.icon(name, size='1.75rem')
                    ui.label(name).classes('text-xs text-gray-500')

        with section('Click', 'The event reaches Python and updates the counter.'):
            count = {'value': 0}

            def increment() -> None:
                count['value'] += 1
                counter.text = f'Clicks: {count["value"]}'

            ui.button('Click me', on_click=increment)
            counter = ui.label('Clicks: 0')

        with section('Disabled and loading'):
            for variant in VARIANTS[:-1]:
                ui.button(variant.capitalize(), variant=variant).disable()
            ui.button('Please wait').props('loading')
            target = ui.button('Can be enabled', variant='outline')
            ui.switch('Active', value=True).bind_value_to(target, 'enabled')

        with section('Explicit colors', 'color= takes precedence, as in the original API.'):
            ui.button('positive', color='positive')
            ui.button('indigo-500', color='indigo-500').classes('text-white')
            ui.button('#0f766e', color='#0f766e').classes('text-white')
            ui.button('outline + negative', color='negative', variant='outline')
            ui.button('.classes()').classes('bg-pink-600 text-white rounded-full')

        with section('Old props of Quasar', 'Existing code for NiceGUI is translated.'):
            ui.button('flat').props('flat')
            ui.button('outline').props('outline')
            ui.button('rounded').props('rounded')
            ui.button('dense').props('dense')
            ui.button(icon='menu').props('flat round').props('aria-label=Menu')
            ui.button('link').props('href=https://ui.shadcn.com target=_blank outline')

        with section('Checkbox'):
            ui.checkbox('I accept the terms', on_change=lambda e: box_state.set_text(f'Value: {e.value}'))
            box_state = ui.label('Value: False').classes('text-sm opacity-60')
            ui.checkbox('Checked', value=True)
            ui.checkbox('Partial', value=None)
            ui.checkbox('Disabled', value=True).disable()
            ui.checkbox('Color', value=True).props('color=positive')
            ui.checkbox('Icons', value=True).props('checked-icon=star unchecked-icon=star_border')

        with section('Input'), ui.grid(columns=2).classes('w-full gap-6 items-start'):
            name = ui.input('Name', placeholder='Ada Lovelace').props('hint="As shown in your profile"')
            ui.input('Copy of the name').bind_value(name)
            ui.input('Email', validation={'Invalid email': lambda v: '@' in v}).props('type=email')
            ui.input('Password', password=True, password_toggle_button=True, value='secret')
            ui.input('Price', value='100', prefix='€', suffix='EUR')
            ui.input('Favorite color', autocomplete=['red', 'green', 'blue'], placeholder='Type "r" and press Tab')
            with ui.input('Search', value='shadcn').props('clearable').add_slot('prepend'):
                ui.icon('search')
            ui.input('Disabled', value='Not editable').disable()
            ui.input(placeholder='Without a label, rounded').props('rounded')
            ui.input('Date with a mask (Quasar)').props('mask="##/##/####"')

        with section('Required fields', 'The error appears when you leave the field or submit the form.'), \
                ui.column().classes('w-80 gap-4 items-stretch'):
            fields = [
                ui.input('Full name', required=True),
                ui.input('Company', required='Enter your company'),
                ui.select(['Italy', 'France', 'Spain'], label='Country', required=True),
                ui.checkbox('I accept the conditions', required=True),
            ]

            def submit() -> None:
                valid = [field.validate() for field in fields]
                result.text = 'The form is valid' if all(valid) else 'Fill in the required fields'

            ui.button('Submit form', on_click=submit)
            result = ui.label().classes('text-sm opacity-60')

        with section('Select'), ui.grid(columns=2).classes('w-full gap-6 items-start'):
            fruits = {'apple': 'Apple', 'pear': 'Pear', 'grapes': 'Grapes', 'kiwi': 'Kiwi'}
            ui.select(fruits, label='Single', value='apple', on_change=lambda e: fruit.set_text(f'Value: {e.value}'))
            fruit = ui.label('Value: apple').classes('text-sm opacity-60 self-center')
            ui.select(fruits, label='Multiple', value=['apple', 'grapes'], multiple=True, clearable=True)
            ui.select(fruits, label='Multiple with chips', value=['apple', 'grapes'], multiple=True).props('use-chips')
            ui.select(fruits, label='Placeholder').props('placeholder="Choose a fruit"')
            ui.select([f'Option {i}' for i in range(1, 51)], label='Long list')
            ui.select(fruits, label='Disabled', value='pear').disable()
            ui.select(fruits, label='With search', with_input=True)

        with section('Textarea'), ui.grid(columns=2).classes('w-full gap-6 items-start'):
            ui.textarea('Message', placeholder='Type here...').props('rows=3 counter maxlength=100')
            ui.textarea('Grows with the text', value='Press Enter').props('autogrow')
            ui.textarea('Required', required=True).props('rows=3')
            ui.textarea('Disabled', value='Not editable').props('rows=3').disable()

        with section('Number'), ui.grid(columns=2).classes('w-full gap-6 items-start'):
            ui.number('From 0 to 10', value=1, min=0, max=10, on_change=lambda e: number.set_text(f'Value: {e.value}'))
            number = ui.label('Value: 1').classes('text-sm opacity-60 self-center')
            ui.number('Price', value=42, format='%.2f', precision=2, step=0.5, prefix='€')
            ui.number('Without buttons', value=3).props('hide-controls')
            ui.number('Required', required=True)
            ui.number('Disabled', value=5).disable()

        with section('Switch'):
            ui.switch('Notifications', on_change=lambda e: switch.set_text(f'Value: {e.value}'))
            switch = ui.label('Value: False').classes('text-sm opacity-60')
            ui.switch('Active', value=True)
            ui.switch('Partial', value=None)
            ui.switch('Disabled', value=True).disable()
            ui.switch('Color', value=True).props('color=positive')
            ui.switch('Icons', value=True).props('checked-icon=check unchecked-icon=close')
            ui.switch('Required', required=True)

        with section('Radio').classes('gap-10 items-start'):
            ui.radio(['Apple', 'Pear', 'Grapes'], value='Apple')
            ui.radio({1: 'Monthly', 2: 'Yearly'}, value=1).props('inline')
            ui.radio(['Green', 'Other'], value='Green').props('color=positive')
            ui.radio(['Yes', 'No'], value='Yes').disable()
            plan = ui.radio(['Basic', 'Pro'], required='Choose a plan')
            ui.button('Verify', on_click=plan.validate, variant='outline')

        with section('Radio group').classes('gap-12 items-start'):
            with ui.column().classes('gap-3'):
                ui.label('One ui.radio, 3 options').classes('text-sm font-medium')
                size = ui.radio(['Small', 'Medium', 'Large'], value='Medium')
                ui.label().classes('text-sm opacity-60').bind_text_from(size, 'value', lambda v: f'Choice: {v}')
            with ui.column().classes('gap-3'):
                ui.label('In a row').classes('text-sm font-medium')
                ui.radio(['S', 'M', 'L', 'XL'], value='M').props('inline')
            with ui.column().classes('gap-3'):
                ui.label('With custom content').classes('text-sm font-medium')
                shipping = {
                    'standard': ('local_shipping', 'Standard', '3-5 days, free'),
                    'express': ('bolt', 'Express', 'Tomorrow, € 9'),
                    'pickup': ('storefront', 'Store pickup', 'Ready in 2 hours'),
                }
                delivery = ui.radio(list(shipping), value='standard')
                for i, (icon, title, description) in enumerate(shipping.values()):
                    with delivery.add_slot(f'label-{i}'), ui.row(wrap=False, align_items='center').classes('gap-3'):
                        ui.icon(icon, size='sm')
                        with ui.column().classes('gap-0'):
                            ui.label(title)
                            ui.label(description).classes('text-sm font-normal opacity-60')

        with section('Slider').classes('gap-10 items-start'):
            with ui.column().classes('w-80 gap-6 items-stretch'):
                volume = ui.slider(min=0, max=100, value=40).props('label aria-label=Volume')
                ui.label().bind_text_from(volume, 'value', lambda v: f'Volume: {v}').classes('text-sm opacity-60')
                ui.slider(min=0, max=100, step=10, value=50).props('markers snap label aria-label="In steps"')
                ui.slider(min=0, max=100, value=60).props('color=positive aria-label=Colored')
                ui.slider(min=0, max=100, value=30).props('aria-label=Disabled').disable()
                price = ui.range(min=0, max=500, value={'min': 100, 'max': 350}).props('label drag-range')
                ui.label().classes('text-sm opacity-60') \
                    .bind_text_from(price, 'value', lambda v: f'Price: € {v["min"]} to {v["max"]}')
            ui.slider(min=0, max=100, value=70).props('vertical reverse label-always aria-label=Vertical')

        with section('Dropdown button'):
            with ui.dropdown_button('Actions', auto_close=True):
                ui.item('Edit', on_click=lambda: ui.notify('Edit'))
                ui.item('Duplicate', on_click=lambda: ui.notify('Duplicate'))
            with ui.dropdown_button('Export', icon='download', variant='outline', auto_close=True):
                ui.item('PDF', on_click=lambda: ui.notify('PDF'))
                ui.item('CSV', on_click=lambda: ui.notify('CSV'))
            with ui.dropdown_button('Save', split=True, auto_close=True, on_click=lambda: ui.notify('Saved')):
                ui.item('Save as', on_click=lambda: ui.notify('Save as'))
            with ui.dropdown_button('Settings', split=True, variant='outline'):
                ui.switch('Notifications')
            ui.dropdown_button('Disabled', variant='secondary').disable()

        with section('Card').classes('items-start'):
            with ui.card().classes('w-96 items-stretch'):
                with ui.row(wrap=False).classes('items-start justify-between'):
                    with ui.column().classes('gap-1'):
                        ui.label('Log in to your account').classes('text-base font-medium leading-snug')
                        ui.label('Enter your email to log in').classes('text-sm opacity-60')
                    ui.button('Sign up', variant='link')
                ui.input('Email', placeholder='m@example.com')
                ui.input('Password', password=True)
                with ui.card_actions().props('vertical'):
                    ui.button('Log in')
                    ui.button('Log in with Google', variant='outline')
            with ui.card():
                ui.label('Pro plan').classes('font-semibold')
                ui.label('Renews on March 12').classes('text-sm opacity-60')
                ui.button('Manage', variant='outline')
            with ui.card().tight().classes('w-72'):
                ui.image('https://nicegui.io/images/hikers/640/360')
                with ui.card_section():
                    ui.label('Hike').classes('font-semibold')
                    ui.label('Three days in the mountains').classes('text-sm opacity-60')
                with ui.card_actions().props('align=right'):
                    ui.button('Cancel', variant='ghost')
                    ui.button('Book')
            with ui.card().classes('shadow-lg'):
                ui.label('With a shadow')

        with section('Dialog'):
            with ui.dialog() as profile, ui.card().classes('w-96 items-stretch'):
                with ui.row().classes('items-center justify-between'):
                    ui.label('Edit profile').classes('text-lg font-semibold')
                    ui.button(icon='close', variant='ghost', size='icon-sm', on_click=profile.close) \
                        .props('aria-label=Close')
                ui.input('Your name', value='Ada')
                ui.select(['Italian', 'English'], label='Language', value='Italian')
                with ui.card_actions().props('align=right'):
                    ui.button('Cancel', variant='outline', on_click=profile.close)
                    ui.button('Save', on_click=profile.close)
            ui.button('Edit profile', on_click=profile.open, variant='outline')

            with ui.dialog().props('persistent') as confirm, ui.card().classes('w-96'):
                ui.label('Delete the project?').classes('text-lg font-semibold')
                ui.label('This action cannot be undone.').classes('text-sm opacity-60')
                with ui.card_actions().props('align=right'):
                    ui.button('Cancel', variant='outline', on_click=confirm.close)
                    ui.button('Delete', variant='destructive', on_click=lambda: confirm.submit(True))

            async def delete() -> None:
                if await confirm:
                    ui.notify('Project deleted')

            ui.button('Delete project', variant='destructive', on_click=delete)

        with section('Menu'):
            with ui.button('Project', variant='outline'), ui.menu():
                ui.item_label('My project').props('header')
                ui.menu_item('Rename', on_click=lambda: ui.notify('Rename'))
                with ui.menu_item('Share', auto_close=False):
                    with ui.item_section().props('side'):
                        ui.icon('keyboard_arrow_right')
                    with ui.menu().props('anchor="top end" self="top start" auto-close'):
                        ui.menu_item('Email')
                        ui.menu_item('Copy link')
                ui.menu_item('Archive').props('disable')
                ui.separator()
                ui.menu_item('Delete', variant='destructive', on_click=lambda: ui.notify('Deleted'))
            with ui.button('With a card', variant='outline'), ui.menu(), ui.card():
                ui.label('Any content').classes('font-semibold')
                ui.switch('Notifications')
            with ui.card():
                ui.label('Right-click here')
                with ui.context_menu():
                    ui.menu_item('Open')
                    ui.separator()
                    ui.menu_item('Delete', variant='destructive')

        with section('Tabs').classes('gap-10 items-start'):
            with ui.column().classes('w-80'):
                with ui.tabs().classes('w-full') as tabs:
                    ui.tab('Profile', icon='person')
                    ui.tab('Messages', icon='mail')
                    ui.tab('Archive').disable()
                with ui.tab_panels(tabs, value='Profile').classes('w-full'):
                    with ui.tab_panel('Profile'):
                        ui.label('Your data')
                    with ui.tab_panel('Messages'):
                        ui.label('Two new messages')
            with ui.tabs(variant='line', value='Day'):
                for name in ['Day', 'Week', 'Month']:
                    ui.tab(name)

        with section('Tooltip'):
            ui.button('Hover me', variant='outline').tooltip('Additional information')
            with ui.button('Above', variant='outline'):
                ui.tooltip('Appears above').props('anchor="top middle" self="bottom middle"')
            with ui.button('Colored', variant='outline'):
                ui.tooltip('Great choice').classes('bg-green text-white')
            ui.input(placeholder='Field').tooltip('Works on fields, too').props('aria-label=Field')

        with section('Table').classes('items-start'):
            ui.table(
                title='Invoices',
                columns=[
                    {'name': 'id', 'label': 'Invoice', 'field': 'id', 'align': 'left', 'sortable': True},
                    {'name': 'state', 'label': 'Status', 'field': 'state', 'align': 'left'},
                    {'name': 'total', 'label': 'Amount', 'field': 'total', 'sortable': True, ':format': 'v => "€ " + v'},
                ],
                rows=[
                    {'id': 'INV001', 'state': 'Paid', 'total': 250},
                    {'id': 'INV002', 'state': 'Pending', 'total': 150},
                    {'id': 'INV003', 'state': 'Unpaid', 'total': 350},
                    {'id': 'INV004', 'state': 'Paid', 'total': 450},
                ],
                row_key='id', selection='multiple', pagination=3,
            ).classes('w-full')

        with section('Badge').classes('gap-4'):
            ui.badge('Default')
            ui.badge('Secondary', variant='secondary')
            ui.badge('Error', variant='destructive')
            ui.badge('Draft', variant='outline')
            ui.badge('Active', color='green-8')
            with ui.badge('Verified', variant='secondary'):
                ui.icon('check')
            with ui.button('Messages', variant='outline'):
                ui.badge('3', color='red').props('floating')
            with ui.button(icon='notifications', variant='outline').props('aria-label=Notifications'):
                ui.badge(color='red').props('floating')

        with section('Notify'):
            for text, message, kind in [
                ('Success', 'Changes saved', 'positive'),
                ('Error', 'Saving failed', 'negative'),
                ('Warning', 'Storage almost full', 'warning'),
                ('Info', 'New version available', 'info'),
            ]:
                ui.button(text, variant='outline', on_click=lambda m=message, k=kind: ui.notify(m, type=k))
            ui.button('With a description', variant='outline', on_click=lambda: ui.notify(
                'Event created', caption='Sunday, 9:00', close_button='Close', progress=True))
            ui.button('Solid color', variant='outline', on_click=lambda: ui.notify('Deleted', color='negative'))

        with section('Progress').classes('gap-6 flex-col items-stretch w-96'):
            progress = ui.linear_progress(0.6)
            ui.linear_progress(show_value=False).bind_value_from(progress, 'value')
            ui.linear_progress(0.4, show_value=False, color='positive')
            ui.linear_progress(show_value=False).props('indeterminate')
            ui.slider(min=0, max=1, step=0.01).bind_value(progress, 'value').props('aria-label=Progress')

        with section('Toggle'):
            ui.toggle(['Day', 'Week', 'Month'], value='Week')
            ui.toggle(['Day', 'Week', 'Month'], value='Day', variant='default')
            ui.toggle(['Small', 'Medium', 'Large'], value='Medium', clearable=True)
            ui.toggle(['Yes', 'No'], value='Yes').props('toggle-color=primary')
            ui.toggle(['One', 'Two'], value='One').disable()

        with section('Date').classes('items-start gap-6'):
            ui.date('2026-12-15')
            ui.date({'from': '2026-12-08', 'to': '2026-12-17'}).props('range')
            ui.date('2026-12-15').props('title="Vacation" subtitle="Company calendar" color=teal')
            with ui.column():
                ui.date_input('Date of birth', placeholder='YYYY-MM-DD')
                ui.date_input('Period', range_input=True).classes('w-64')
                ui.date_input('Disabled', value='2026-12-10').disable()

        with section('Time').classes('items-start gap-6'):
            ui.time('09:30')
            ui.time('18:45').props('format24h now-btn')
            with ui.column():
                ui.time_input('Meeting time', value='14:30')
                ui.time_input('Disabled', value='08:00').disable()

        with section('Expansion').classes('items-start flex-col items-stretch w-96'):
            with ui.column().classes('w-full'):
                with ui.expansion('Shipping', group='faq', value=True):
                    ui.label('We ship worldwide.')
                with ui.expansion('Returns', group='faq', icon='undo'):
                    ui.label('You have 30 days to return an item.')
                with ui.expansion('Support', group='faq', caption='Monday to Friday'):
                    ui.label('Send us an email.')
            with ui.expansion('With a border', icon='inventory_2').classes('w-full border border-gray-500/30 rounded-lg'):
                ui.label('Content in the box')

        with section('Pagination').classes('flex-col items-start'):
            pages = ui.pagination(1, 20, value=8, direction_links=True).props('max-pages=7')
            ui.label().classes('text-sm').bind_text_from(pages, 'value', lambda value: f'Page {value} of 20')
            ui.pagination(1, 100, direction_links=True).props('input')
            ui.pagination(1, 5).props('active-color=primary')

        with section('Header, drawer and footer', 'A side panel needs a whole page.'):
            ui.button('Open the example page', variant='outline', on_click=lambda: ui.navigate.to('/drawer'))

        with section('Breadcrumb', 'The path to the current page. The separators are added automatically.'):
            with ui.column():
                with ui.breadcrumb():
                    ui.breadcrumb_item('Home', '/', icon='home')
                    with ui.breadcrumb_item(icon='more_horiz'):
                        with ui.menu():
                            ui.menu_item('Documentation', lambda: ui.notify('Documentation'))
                            ui.menu_item('Themes', lambda: ui.notify('Themes'))
                    ui.breadcrumb_item('Components', on_click=lambda: ui.notify('Components'))
                    ui.breadcrumb_item('Breadcrumb')
                with ui.breadcrumb(separator='/'):
                    ui.breadcrumb_item('Projects', '/')
                    ui.breadcrumb_item('Settings')

        with section('Avatar', 'An icon, initials or an image; gray if you set no color.'):
            ui.avatar('person', size='sm')
            ui.avatar('person')
            ui.avatar('person', size='lg')
            ui.avatar('favorite', color='primary')
            ui.avatar('eco', color='green', text_color='white', rounded=True)
            with ui.avatar():
                ui.label('AL')
            with ui.row().classes('gap-0 -space-x-2'):
                for seed in [11, 22, 33]:
                    with ui.avatar().classes('ring-2 ring-white dark:ring-black'):
                        ui.image(f'https://picsum.photos/id/{seed}/80')

        with section('Separator'):
            with ui.column().classes('w-80 gap-3'):
                ui.label('Profile')
                ui.separator()
                with ui.row().classes('h-5 items-center gap-3'):
                    ui.label('Home')
                    ui.separator().props('vertical')
                    ui.label('Themes')
                    ui.separator().props('vertical')
                    ui.label('Settings')

        with section('Skeleton', 'Placeholders while data is loading.'):
            with ui.row(align_items='center'):
                ui.skeleton('QAvatar')
                with ui.column().classes('gap-1'):
                    ui.skeleton('text').classes('w-48')
                    ui.skeleton('text').classes('w-32')
            ui.skeleton('QInput').classes('w-48')
            ui.skeleton('QBtn', animation='wave')

        with section('Spinner and circular progress'):
            ui.spinner()
            ui.spinner(size='lg')
            ui.spinner('dots', size='lg')
            ui.spinner(size='lg', color='green')
            progress = ui.slider(min=0, max=1, step=0.01, value=0.4).classes('w-40')
            ui.circular_progress(size='64px').bind_value_from(progress, 'value')
            ui.circular_progress(0.7, size='64px', color='green')
            ui.circular_progress(show_value=False, size='32px').props('indeterminate')

        with section('Sheet', 'A temporary panel which floats above the page.'):
            for side, label in [('right', 'Right'), ('left', 'Left'), ('top', 'Top'), ('bottom', 'Bottom')]:
                with ui.sheet(side).props('aria-label="Edit profile"') as sheet:
                    with ui.column().classes('gap-0'):
                        ui.label('Edit profile').classes('text-base font-medium')
                        ui.label('Press Save when you are done.').classes('opacity-60')
                    ui.input('Email', value='ada@example.com').classes('w-full')
                    ui.input('Username', value='ada').classes('w-full')
                    with ui.column().classes('w-full mt-auto gap-2'):
                        ui.button('Save', on_click=sheet.close).classes('w-full')
                        ui.button('Cancel', variant='outline', on_click=sheet.close).classes('w-full')
                ui.button(label, variant='outline', on_click=sheet.open)

        with section('Popover', 'ui.popup opens with a click, in the look of the popover of shadcn.'):
            with ui.button('Dimensions', variant='outline'):
                with ui.popup() as popup:
                    with ui.column().classes('gap-0.5'):
                        ui.label('Dimensions').classes('font-medium')
                        ui.label('Set the dimensions of the layer.').classes('opacity-60')
                    ui.input('Width', value='100%').classes('w-full')
                    ui.input('Height', value='25px').classes('w-full')
                    ui.button('Save', on_click=popup.close)

        with section('Hover card', 'Hover a profile: you can also move into the card and click.'):
            for side, name in [('bottom', '@ada'), ('right', '@grace')]:
                with ui.button(name, variant='link'):
                    with ui.hover_card(side=side):
                        with ui.row(wrap=False).classes('gap-3'):
                            with ui.avatar():
                                ui.label(name[1].upper())
                            with ui.column().classes('gap-1 items-start'):
                                ui.label(name).classes('font-medium')
                                ui.label('Mathematician and programmer.')
                                ui.button('Follow', size='sm', on_click=lambda n=name: ui.notify(f'You now follow {n}'))

        with section('Native select', 'The browser draws the list, which is handy on phones.'):
            ui.native_select({'Fruits': ['Apple', 'Pear'], 'Vegetables': {'c': 'Carrot'}},
                             label='Food', placeholder='Choose a food').classes('w-48')
            ui.native_select(['Italy', 'France'], label='Country', value='Italy', size='sm').classes('w-48')

        with section('Input OTP', 'The right code is 123456. Try pasting "123-456", too.'):
            def check() -> None:
                if otp.value == '123456':
                    otp.error = None
                    ui.notify('Login verified', type='positive')
                else:
                    otp.value = ''
                    otp.error = 'Wrong code, please try again.'

            with ui.card().classes('w-full max-w-sm items-stretch'):
                with ui.column().classes('gap-1'):
                    ui.label('Verify the code').classes('text-base font-medium')
                    ui.label('We sent it to m@example.com.').classes('text-sm opacity-60')
                with ui.column().classes('items-stretch gap-2'):
                    with ui.row().classes('items-center justify-between'):
                        ui.label('Verification code').classes('text-sm font-medium')
                        ui.button('Send again', icon='refresh', variant='outline', size='xs',
                                  on_click=lambda: ui.notify('New code sent'))
                    otp = ui.input_otp(groups=[3, 3], on_complete=check).props('aria-label="Verification code"') \
                        .classes('**:data-[slot=input-otp-slot]:h-11 **:data-[slot=input-otp-slot]:text-xl')
                    ui.link('I no longer have access to this email', '#').classes('text-sm text-inherit! opacity-60')
                with ui.card_actions().props('vertical'):
                    ui.button('Verify', on_click=check)
                    ui.label('Trouble logging in? Contact support.').classes('text-sm opacity-60')
            ui.input_otp(4, label='Invitation code', pattern='alphanumeric')

        with section('Toast', 'Press several times: the messages stack up and open on hover.'):
            ui.button('Delete file', variant='outline', on_click=lambda: ui.toast(
                'File deleted', description='report.pdf is in the trash.',
                action='Undo', on_action=lambda: ui.toast('File restored', type='success')))

            async def upload() -> None:
                toast = ui.toast('Uploading...', type='loading')
                await asyncio.sleep(2)
                toast.title = 'Upload complete'
                toast.type = 'success'

            ui.button('Upload', variant='outline', on_click=upload)
            for type_ in ['success', 'info', 'warning', 'error']:
                ui.button(type_, variant='outline',
                          on_click=lambda t=type_: ui.toast(f'Message "{t}"', description='With a description.', type=t))
            ui.button('ui.notify', variant='secondary',
                      on_click=lambda: ui.notify('Saved', type='positive', close_button='Close'))

        with section('Menubar', 'With a menu open, hover the others or use the arrow keys.'):
            with ui.menubar():
                with ui.menubar_menu('File'):
                    ui.menu_item('New tab', lambda: ui.notify('New tab'))
                    ui.menu_item('Open', lambda: ui.notify('Open'))
                    ui.separator()
                    ui.menu_item('Print', lambda: ui.notify('Print'))
                with ui.menubar_menu('Edit'):
                    ui.menu_item('Undo', lambda: ui.notify('Undo'))
                    ui.menu_item('Redo', lambda: ui.notify('Redo'))
                with ui.menubar_menu('View'):
                    ui.menu_item('Full screen', lambda: ui.notify('Full screen'))

        with section('Navigation menu', 'For the bar of a website: simple links or panels.'):
            with ui.navigation_menu():
                with ui.navigation_menu_item('Components'):
                    with ui.element('div').classes('grid grid-cols-2 gap-1 w-96'):
                        ui.navigation_menu_link('Button', '#', description='Starts an action.')
                        ui.navigation_menu_link('Card', '#', description='Groups content.')
                        ui.navigation_menu_link('Dialog', '#', description='Asks for confirmation.')
                        ui.navigation_menu_link('Toast', '#', description='A short message.')
                ui.navigation_menu_item('Documentation', '#', active=True)
                ui.navigation_menu_item('Pricing', '#')

        with section('Attachment', 'A file with its state; the buttons on the right are normal ui.button elements.').classes('items-start'):
            for title, description, state in [('report.pdf', '2.4 MB', 'done'),
                                              ('video.mp4', 'Uploading · 64%', 'uploading'),
                                              ('archive.zip', 'Upload failed', 'error')]:
                with ui.attachment(title, description=description, state=state) as attachment:
                    ui.button(icon='close', variant='ghost', size='icon-xs', on_click=attachment.delete) \
                        .props(f'aria-label="Remove {title}"')
            ui.attachment('invoice.pdf', description='Clickable', on_click=lambda: ui.notify('Preview'))
            ui.attachment('mountain.jpg', image='https://picsum.photos/id/29/640/360', orientation='vertical')

        with section('Chat: bubble, marker and chat message'):
            with ui.column().classes('w-full max-w-md gap-3'):
                ui.marker('Today', variant='separator')
                ui.chat_message('Did you publish the new version?', name='Ada', stamp='10:41',
                                avatar='https://picsum.photos/id/64/80/80')
                ui.chat_message(['Yes, five minutes ago.', 'Everything works.'], stamp='10:42', sent=True)
                bubble = ui.bubble('Great work!', variant='secondary', reactions=['🎉'])
                ui.button('Add a reaction', variant='outline', size='xs',
                          on_click=lambda: bubble.set_reactions(['🎉', '👍']))
                with ui.marker().props('role=status'):
                    ui.spinner(size='1em')
                    ui.label('Ada is typing...')
            with ui.column().classes('gap-2'):
                for variant in ['default', 'secondary', 'muted', 'tinted', 'outline', 'ghost', 'destructive']:
                    ui.bubble(variant, variant=variant)

        with section('Questionnaire', 'One question at a time. You can also answer with the number keys.'):
            with ui.card().classes('w-96 max-w-full items-stretch'):
                ui.questionnaire([
                    {'name': 'project', 'title': 'What shall we build next?', 'description': 'Choose an answer.',
                     'options': {'site': {'label': 'The website', 'description': 'Home and documentation.'},
                                 'app': {'label': 'An app', 'description': 'A complete example.'}},
                     'input': 'Another answer', 'required': True},
                    {'name': 'features', 'title': 'Which features do you need?', 'options': ['Search', 'Export', 'Themes'],
                     'multiple': True},
                    {'name': 'comment', 'title': 'Anything to add?', 'input': 'Your comment'},
                ], shortcuts=True, on_submit=lambda e: ui.notify(f'Answers: {e.value}')).props(
                    'previous-label="Back" skip-label="Skip" next-label="Next" submit-label="Submit" '
                    'progress-label="Question {current} of {total}" error-message="Please answer the question."')

        with section('Chart', 'Drawn with ECharts; hover to see the values.').classes('items-start'):
            visits = [{'month': 'Jan', 'computer': 186, 'phone': 80}, {'month': 'Feb', 'computer': 305, 'phone': 200},
                      {'month': 'Mar', 'computer': 237, 'phone': 120}, {
                          'month': 'Apr', 'computer': 73, 'phone': 190},
                      {'month': 'May', 'computer': 209, 'phone': 130}]
            series = {'computer': 'Computer', 'phone': 'Phone'}
            with ui.element('div').classes('grid sm:grid-cols-2 gap-4 w-full'):
                for title, options in {
                    'Bars': {'y': series},
                    'Area': {'type': 'area', 'y': series, 'stacked': True},
                    'Lines': {'type': 'line', 'y': series},
                    'Horizontal bars': {'y': 'computer', 'horizontal': True},
                    'Donut': {'type': 'donut', 'y': 'computer',
                              'on_click': lambda e: ui.notify(f'{e.name}: {e.value}')},
                    'Radar': {'type': 'radar', 'y': series},
                }.items():
                    with ui.card().classes('items-stretch'):
                        ui.label(title).classes('font-medium')
                        ui.chart(visits, x='month', **options)

        with section('Next to Quasar', 'These components are not redrawn yet.'):
            with ui.column():
                with ui.button_group():
                    ui.button('One', variant='outline')
                    ui.button('Two', variant='outline')
                    ui.button('Three', variant='outline')
                ui.color_input('Color', value='#4f46e5', preview=True)


@ui.page('/drawer')
def drawer_page() -> None:
    ui.page_title('Header, drawer and footer in the look of shadcn')
    dark = ui.dark_mode(False)
    with ui.left_drawer() as drawer:
        with ui.list().classes('w-full'):
            for title, icon in [('Overview', 'home'), ('Orders', 'list'), ('Settings', 'settings')]:
                with ui.item(on_click=lambda title=title: ui.notify(title)) as item:
                    with ui.item_section().props('avatar'):
                        ui.icon(icon)
                    with ui.item_section():
                        ui.item_label(title)
                if title == 'Overview':
                    item.props('active')
            with ui.expansion('Archive', icon='folder').classes('w-full'):
                ui.item('Invoices', on_click=lambda: ui.notify('Invoices'))
                ui.item('Contracts', on_click=lambda: ui.notify('Contracts'))
    with ui.header().classes('items-center'):
        ui.button(icon='menu', variant='ghost', on_click=drawer.toggle).props('aria-label=Menu')
        with ui.breadcrumb():
            ui.breadcrumb_item('Demo', '/')
            ui.breadcrumb_item('Drawer')
        ui.space()
        ui.button('Theme', variant='outline', on_click=dark.toggle)
        ui.avatar('person')
    with ui.footer().classes('items-center'):
        ui.label('Footer').classes('text-sm opacity-60')
    ui.label('Content of the page')
    ui.label('Make the window narrower: the panel opens above the page.').classes('text-sm opacity-60')


ui.run(title='Components in the look of shadcn', port=8123, show=False, reload=False)
