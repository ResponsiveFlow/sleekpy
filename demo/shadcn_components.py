#!/usr/bin/env python3
"""Demo of the shadcn-style components next to those which are still rendered by Quasar."""
import asyncio

from nicegui import ui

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
    ui.page_title('Componenti in stile shadcn')
    dark = ui.dark_mode(False)

    with ui.column().classes('w-full max-w-3xl mx-auto p-6 gap-10'):
        with ui.row().classes('w-full items-center justify-between'):
            ui.label('Componenti in stile shadcn').classes('text-2xl font-semibold tracking-tight')
            ui.button('Tema', icon='dark_mode', on_click=dark.toggle, variant='outline', size='sm').mark('theme')

        with section('Varianti'):
            for variant in VARIANTS:
                ui.button(variant.capitalize(), variant=variant)

        with section('Dimensioni'):
            for size in ['xs', 'sm', 'default', 'lg']:
                ui.button(size, size=size)
            for size in ['icon-xs', 'icon-sm', 'icon', 'icon-lg']:
                ui.button(icon='add', size=size, variant='outline').props(f'aria-label="{size}"')

        with section('Icone e contenuto'):
            ui.button('Salva', icon='save')
            ui.button('Avanti', variant='outline').props('icon-right=arrow_forward')
            ui.button(icon='delete', variant='destructive').props('aria-label=Elimina').tooltip('Elimina')
            with ui.button(variant='secondary'):
                ui.label('Con badge')
                ui.badge('3')

        with section('Icone Lucide', 'I nomi Material comuni mostrano il disegno Lucide; "material:" riporta quello originale.'):
            for name in ['lucide:house', 'lucide:party-popper', 'home', 'material:home', 'star', 'star_border']:
                with ui.column().classes('items-center gap-1'):
                    ui.icon(name, size='1.75rem')
                    ui.label(name).classes('text-xs text-gray-500')

        with section('Click', "L'evento arriva a Python e aggiorna il contatore."):
            count = {'value': 0}

            def increment() -> None:
                count['value'] += 1
                counter.text = f'Click: {count["value"]}'

            ui.button('Cliccami', on_click=increment)
            counter = ui.label('Click: 0')

        with section('Disabilitato e caricamento'):
            for variant in VARIANTS[:-1]:
                ui.button(variant.capitalize(), variant=variant).disable()
            ui.button('Attendi').props('loading')
            target = ui.button('Attivabile', variant='outline')
            ui.switch('Attivo', value=True).bind_value_to(target, 'enabled')

        with section('Colori espliciti', "color= ha la precedenza, come nell'API originale."):
            ui.button('positive', color='positive')
            ui.button('indigo-500', color='indigo-500').classes('text-white')
            ui.button('#0f766e', color='#0f766e').classes('text-white')
            ui.button('outline + negative', color='negative', variant='outline')
            ui.button('.classes()').classes('bg-pink-600 text-white rounded-full')

        with section('Vecchi props Quasar', 'Il codice NiceGUI esistente viene tradotto.'):
            ui.button('flat').props('flat')
            ui.button('outline').props('outline')
            ui.button('rounded').props('rounded')
            ui.button('dense').props('dense')
            ui.button(icon='menu').props('flat round').props('aria-label=Menu')
            ui.button('link').props('href=https://ui.shadcn.com target=_blank outline')

        with section('Checkbox'):
            ui.checkbox('Accetto i termini', on_change=lambda e: box_state.set_text(f'Valore: {e.value}'))
            box_state = ui.label('Valore: False').classes('text-sm opacity-60')
            ui.checkbox('Selezionato', value=True)
            ui.checkbox('Parziale', value=None)
            ui.checkbox('Disabilitato', value=True).disable()
            ui.checkbox('Colore', value=True).props('color=positive')
            ui.checkbox('Icone', value=True).props('checked-icon=star unchecked-icon=star_border')

        with section('Input'), ui.grid(columns=2).classes('w-full gap-6 items-start'):
            name = ui.input('Nome', placeholder='Mario Rossi').props('hint="Come appare nel profilo"')
            ui.input('Copia del nome').bind_value(name)
            ui.input('Email', validation={'Email non valida': lambda v: '@' in v}).props('type=email')
            ui.input('Password', password=True, password_toggle_button=True, value='segreta')
            ui.input('Prezzo', value='100', prefix='€', suffix='EUR')
            ui.input('Colore preferito', autocomplete=['rosso', 'verde', 'blu'], placeholder='Scrivi "r" e premi Tab')
            with ui.input('Cerca', value='shadcn').props('clearable').add_slot('prepend'):
                ui.icon('search')
            ui.input('Disabilitato', value='Non modificabile').disable()
            ui.input(placeholder='Senza etichetta, rounded').props('rounded')
            ui.input('Data con maschera (Quasar)').props('mask="##/##/####"')

        with section('Campi obbligatori', "L'errore appare uscendo dal campo o inviando il modulo."), \
                ui.column().classes('w-80 gap-4 items-stretch'):
            fields = [
                ui.input('Nome completo', required=True),
                ui.input('Azienda', required='Scrivi la tua azienda'),
                ui.select(['Italia', 'Francia', 'Spagna'], label='Paese', required=True),
                ui.checkbox('Accetto le condizioni', required=True),
            ]

            def submit() -> None:
                valid = [field.validate() for field in fields]
                result.text = 'Modulo valido' if all(valid) else 'Completa i campi obbligatori'

            ui.button('Invia modulo', on_click=submit)
            result = ui.label().classes('text-sm opacity-60')

        with section('Select'), ui.grid(columns=2).classes('w-full gap-6 items-start'):
            fruits = {'mela': 'Mela', 'pera': 'Pera', 'uva': 'Uva', 'kiwi': 'Kiwi'}
            ui.select(fruits, label='Singola', value='mela', on_change=lambda e: fruit.set_text(f'Valore: {e.value}'))
            fruit = ui.label('Valore: mela').classes('text-sm opacity-60 self-center')
            ui.select(fruits, label='Multipla', value=['mela', 'uva'], multiple=True, clearable=True)
            ui.select(fruits, label='Multipla con chip', value=['mela', 'uva'], multiple=True).props('use-chips')
            ui.select(fruits, label='Segnaposto').props('placeholder="Scegli un frutto"')
            ui.select([f'Opzione {i}' for i in range(1, 51)], label='Lista lunga')
            ui.select(fruits, label='Disabilitata', value='pera').disable()
            ui.select(fruits, label='Con ricerca (Quasar)', with_input=True)

        with section('Textarea'), ui.grid(columns=2).classes('w-full gap-6 items-start'):
            ui.textarea('Messaggio', placeholder='Scrivi qui...').props('rows=3 counter maxlength=100')
            ui.textarea('Cresce con il testo', value='Premi Invio').props('autogrow')
            ui.textarea('Obbligatoria', required=True).props('rows=3')
            ui.textarea('Disabilitata', value='Non modificabile').props('rows=3').disable()

        with section('Numero'), ui.grid(columns=2).classes('w-full gap-6 items-start'):
            ui.number('Da 0 a 10', value=1, min=0, max=10, on_change=lambda e: number.set_text(f'Valore: {e.value}'))
            number = ui.label('Valore: 1').classes('text-sm opacity-60 self-center')
            ui.number('Prezzo', value=42, format='%.2f', precision=2, step=0.5, prefix='€')
            ui.number('Senza pulsanti', value=3).props('hide-controls')
            ui.number('Obbligatorio', required=True)
            ui.number('Disabilitato', value=5).disable()

        with section('Switch'):
            ui.switch('Notifiche', on_change=lambda e: switch.set_text(f'Valore: {e.value}'))
            switch = ui.label('Valore: False').classes('text-sm opacity-60')
            ui.switch('Attivo', value=True)
            ui.switch('Parziale', value=None)
            ui.switch('Disabilitato', value=True).disable()
            ui.switch('Colore', value=True).props('color=positive')
            ui.switch('Icone', value=True).props('checked-icon=check unchecked-icon=close')
            ui.switch('Obbligatorio', required=True)

        with section('Radio').classes('gap-10 items-start'):
            ui.radio(['Mela', 'Pera', 'Uva'], value='Mela')
            ui.radio({1: 'Mensile', 2: 'Annuale'}, value=1).props('inline')
            ui.radio(['Verde', 'Altro'], value='Verde').props('color=positive')
            ui.radio(['Sì', 'No'], value='Sì').disable()
            plan = ui.radio(['Base', 'Pro'], required='Scegli un piano')
            ui.button('Verifica', on_click=plan.validate, variant='outline')

        with section('Radio group').classes('gap-12 items-start'):
            with ui.column().classes('gap-3'):
                ui.label('Un solo ui.radio, 3 opzioni').classes('text-sm font-medium')
                size = ui.radio(['Piccola', 'Media', 'Grande'], value='Media')
                ui.label().classes('text-sm opacity-60').bind_text_from(size, 'value', lambda v: f'Scelta: {v}')
            with ui.column().classes('gap-3'):
                ui.label('In riga').classes('text-sm font-medium')
                ui.radio(['S', 'M', 'L', 'XL'], value='M').props('inline')
            with ui.column().classes('gap-3'):
                ui.label('Con contenuto personalizzato').classes('text-sm font-medium')
                shipping = {
                    'standard': ('local_shipping', 'Standard', '3-5 giorni, gratis'),
                    'express': ('bolt', 'Espressa', 'Domani, 9 €'),
                    'pickup': ('storefront', 'Ritiro in negozio', 'Pronto in 2 ore'),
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
                ui.slider(min=0, max=100, step=10, value=50).props('markers snap label aria-label="A scatti"')
                ui.slider(min=0, max=100, value=60).props('color=positive aria-label=Colorato')
                ui.slider(min=0, max=100, value=30).props('aria-label=Disabilitato').disable()
                price = ui.range(min=0, max=500, value={'min': 100, 'max': 350}).props('label drag-range')
                ui.label().classes('text-sm opacity-60') \
                    .bind_text_from(price, 'value', lambda v: f'Prezzo: da {v["min"]} a {v["max"]} €')
            ui.slider(min=0, max=100, value=70).props('vertical reverse label-always aria-label=Verticale')

        with section('Dropdown button'):
            with ui.dropdown_button('Azioni', auto_close=True):
                ui.item('Modifica', on_click=lambda: ui.notify('Modifica'))
                ui.item('Duplica', on_click=lambda: ui.notify('Duplica'))
            with ui.dropdown_button('Esporta', icon='download', variant='outline', auto_close=True):
                ui.item('PDF', on_click=lambda: ui.notify('PDF'))
                ui.item('CSV', on_click=lambda: ui.notify('CSV'))
            with ui.dropdown_button('Salva', split=True, auto_close=True, on_click=lambda: ui.notify('Salvato')):
                ui.item('Salva con nome', on_click=lambda: ui.notify('Salva con nome'))
            with ui.dropdown_button('Impostazioni', split=True, variant='outline'):
                ui.switch('Notifiche')
            ui.dropdown_button('Disabilitato', variant='secondary').disable()

        with section('Card').classes('items-start'):
            with ui.card().classes('w-96 items-stretch'):
                with ui.row(wrap=False).classes('items-start justify-between'):
                    with ui.column().classes('gap-1'):
                        ui.label('Accedi al tuo account').classes('text-base font-medium leading-snug')
                        ui.label('Inserisci la tua email per accedere').classes('text-sm opacity-60')
                    ui.button('Registrati', variant='link')
                ui.input('Email', placeholder='m@esempio.it')
                ui.input('Password', password=True)
                with ui.card_actions().props('vertical'):
                    ui.button('Accedi')
                    ui.button('Accedi con Google', variant='outline')
            with ui.card():
                ui.label('Abbonamento Pro').classes('font-semibold')
                ui.label('Rinnovo il 12 marzo').classes('text-sm opacity-60')
                ui.button('Gestisci', variant='outline')
            with ui.card().tight().classes('w-72'):
                ui.image('https://nicegui.io/images/hikers/640/360')
                with ui.card_section():
                    ui.label('Escursione').classes('font-semibold')
                    ui.label('Tre giorni in montagna').classes('text-sm opacity-60')
                with ui.card_actions().props('align=right'):
                    ui.button('Annulla', variant='ghost')
                    ui.button('Prenota')
            with ui.card().classes('shadow-lg'):
                ui.label('Con ombra')

        with section('Dialog'):
            with ui.dialog() as profile, ui.card().classes('w-96 items-stretch'):
                with ui.row().classes('items-center justify-between'):
                    ui.label('Modifica profilo').classes('text-lg font-semibold')
                    ui.button(icon='close', variant='ghost', size='icon-sm', on_click=profile.close) \
                        .props('aria-label=Chiudi')
                ui.input('Il tuo nome', value='Ada')
                ui.select(['Italiano', 'Inglese'], label='Lingua', value='Italiano')
                with ui.card_actions().props('align=right'):
                    ui.button('Annulla', variant='outline', on_click=profile.close)
                    ui.button('Salva', on_click=profile.close)
            ui.button('Modifica profilo', on_click=profile.open, variant='outline')

            with ui.dialog().props('persistent') as confirm, ui.card().classes('w-96'):
                ui.label('Eliminare il progetto?').classes('text-lg font-semibold')
                ui.label('Questa azione non si può annullare.').classes('text-sm opacity-60')
                with ui.card_actions().props('align=right'):
                    ui.button('Annulla', variant='outline', on_click=confirm.close)
                    ui.button('Elimina', variant='destructive', on_click=lambda: confirm.submit(True))

            async def delete() -> None:
                if await confirm:
                    ui.notify('Progetto eliminato')

            ui.button('Elimina progetto', variant='destructive', on_click=delete)

        with section('Menu'):
            with ui.button('Progetto', variant='outline'), ui.menu():
                ui.item_label('Il mio progetto').props('header')
                ui.menu_item('Rinomina', on_click=lambda: ui.notify('Rinomina'))
                with ui.menu_item('Condividi', auto_close=False):
                    with ui.item_section().props('side'):
                        ui.icon('keyboard_arrow_right')
                    with ui.menu().props('anchor="top end" self="top start" auto-close'):
                        ui.menu_item('Email')
                        ui.menu_item('Copia link')
                ui.menu_item('Archivia').props('disable')
                ui.separator()
                ui.menu_item('Elimina', variant='destructive', on_click=lambda: ui.notify('Eliminato'))
            with ui.button('Con una card', variant='outline'), ui.menu(), ui.card():
                ui.label('Contenuto libero').classes('font-semibold')
                ui.switch('Notifiche')
            with ui.card():
                ui.label('Clic destro qui')
                with ui.context_menu():
                    ui.menu_item('Apri')
                    ui.separator()
                    ui.menu_item('Elimina', variant='destructive')

        with section('Tabs').classes('gap-10 items-start'):
            with ui.column().classes('w-80'):
                with ui.tabs().classes('w-full') as tabs:
                    ui.tab('Profilo', icon='person')
                    ui.tab('Messaggi', icon='mail')
                    ui.tab('Archivio').disable()
                with ui.tab_panels(tabs, value='Profilo').classes('w-full'):
                    with ui.tab_panel('Profilo'):
                        ui.label('I tuoi dati')
                    with ui.tab_panel('Messaggi'):
                        ui.label('Due messaggi nuovi')
            with ui.tabs(variant='line', value='Giorno'):
                for name in ['Giorno', 'Settimana', 'Mese']:
                    ui.tab(name)

        with section('Tooltip'):
            ui.button('Passa sopra', variant='outline').tooltip('Informazioni aggiuntive')
            with ui.button('Sopra', variant='outline'):
                ui.tooltip('Compare sopra').props('anchor="top middle" self="bottom middle"')
            with ui.button('Colorato', variant='outline'):
                ui.tooltip('Ottima scelta').classes('bg-green text-white')
            ui.input(placeholder='Campo').tooltip('Funziona anche sui campi').props('aria-label=Campo')

        with section('Table').classes('items-start'):
            ui.table(
                title='Fatture',
                columns=[
                    {'name': 'id', 'label': 'Fattura', 'field': 'id', 'align': 'left', 'sortable': True},
                    {'name': 'state', 'label': 'Stato', 'field': 'state', 'align': 'left'},
                    {'name': 'total', 'label': 'Importo', 'field': 'total', 'sortable': True, ':format': 'v => v + " €"'},
                ],
                rows=[
                    {'id': 'INV001', 'state': 'Pagata', 'total': 250},
                    {'id': 'INV002', 'state': 'In attesa', 'total': 150},
                    {'id': 'INV003', 'state': 'Non pagata', 'total': 350},
                    {'id': 'INV004', 'state': 'Pagata', 'total': 450},
                ],
                row_key='id', selection='multiple', pagination=3,
            ).classes('w-full')

        with section('Badge').classes('gap-4'):
            ui.badge('Predefinito')
            ui.badge('Secondario', variant='secondary')
            ui.badge('Errore', variant='destructive')
            ui.badge('Bozza', variant='outline')
            ui.badge('Attivo', color='green-8')
            with ui.badge('Verificato', variant='secondary'):
                ui.icon('check')
            with ui.button('Messaggi', variant='outline'):
                ui.badge('3', color='red').props('floating')
            with ui.button(icon='notifications', variant='outline').props('aria-label=Notifiche'):
                ui.badge(color='red').props('floating')

        with section('Notify'):
            for text, message, kind in [
                ('Successo', 'Modifiche salvate', 'positive'),
                ('Errore', 'Salvataggio non riuscito', 'negative'),
                ('Attenzione', 'Spazio quasi esaurito', 'warning'),
                ('Info', 'Nuova versione disponibile', 'info'),
            ]:
                ui.button(text, variant='outline', on_click=lambda m=message, k=kind: ui.notify(m, type=k))
            ui.button('Con descrizione', variant='outline', on_click=lambda: ui.notify(
                'Evento creato', caption='Domenica, 9:00', close_button='Chiudi', progress=True))
            ui.button('Colore pieno', variant='outline', on_click=lambda: ui.notify('Eliminato', color='negative'))

        with section('Progress').classes('gap-6 flex-col items-stretch w-96'):
            progress = ui.linear_progress(0.6)
            ui.linear_progress(show_value=False).bind_value_from(progress, 'value')
            ui.linear_progress(0.4, show_value=False, color='positive')
            ui.linear_progress(show_value=False).props('indeterminate')
            ui.slider(min=0, max=1, step=0.01).bind_value(progress, 'value').props('aria-label=Avanzamento')

        with section('Toggle'):
            ui.toggle(['Giorno', 'Settimana', 'Mese'], value='Settimana')
            ui.toggle(['Giorno', 'Settimana', 'Mese'], value='Giorno', variant='default')
            ui.toggle(['Piccolo', 'Medio', 'Grande'], value='Medio', clearable=True)
            ui.toggle(['Sì', 'No'], value='Sì').props('toggle-color=primary')
            ui.toggle(['Uno', 'Due'], value='Uno').disable()

        with section('Date').classes('items-start gap-6'):
            ui.date('2026-12-15')
            ui.date({'from': '2026-12-08', 'to': '2026-12-17'}).props('range')
            ui.date('2026-12-15').props('title="Ferie" subtitle="Calendario aziendale" color=teal')
            with ui.column():
                ui.date_input('Data di nascita', placeholder='AAAA-MM-GG')
                ui.date_input('Periodo', range_input=True).classes('w-64')
                ui.date_input('Disabilitata', value='2026-12-10').disable()

        with section('Time').classes('items-start gap-6'):
            ui.time('09:30')
            ui.time('18:45').props('format24h now-btn')
            with ui.column():
                ui.time_input('Orario riunione', value='14:30')
                ui.time_input('Disabilitato', value='08:00').disable()

        with section('Expansion').classes('items-start flex-col items-stretch w-96'):
            with ui.column().classes('w-full'):
                with ui.expansion('Spedizione', group='faq', value=True):
                    ui.label('Spediamo in tutto il mondo.')
                with ui.expansion('Resi', group='faq', icon='undo'):
                    ui.label('Hai 30 giorni per restituire un articolo.')
                with ui.expansion('Assistenza', group='faq', caption='Dal lunedì al venerdì'):
                    ui.label('Scrivici una mail.')
            with ui.expansion('Con bordo', icon='inventory_2').classes('w-full border border-gray-500/30 rounded-lg'):
                ui.label('Contenuto nel riquadro')

        with section('Pagination').classes('flex-col items-start'):
            pages = ui.pagination(1, 20, value=8, direction_links=True).props('max-pages=7')
            ui.label().classes('text-sm').bind_text_from(pages, 'value', lambda value: f'Pagina {value} di 20')
            ui.pagination(1, 100, direction_links=True).props('input')
            ui.pagination(1, 5).props('active-color=primary')

        with section('Header, drawer e footer', 'Un pannello laterale ha bisogno di una pagina intera.'):
            ui.button('Apri la pagina di esempio', variant='outline', on_click=lambda: ui.navigate.to('/drawer'))

        with section('Breadcrumb', 'Il percorso fino alla pagina attuale. I separatori si aggiungono da soli.'):
            with ui.column():
                with ui.breadcrumb():
                    ui.breadcrumb_item('Home', '/', icon='home')
                    with ui.breadcrumb_item(icon='more_horiz'):
                        with ui.menu():
                            ui.menu_item('Documentazione', lambda: ui.notify('Documentazione'))
                            ui.menu_item('Temi', lambda: ui.notify('Temi'))
                    ui.breadcrumb_item('Componenti', on_click=lambda: ui.notify('Componenti'))
                    ui.breadcrumb_item('Breadcrumb')
                with ui.breadcrumb(separator='/'):
                    ui.breadcrumb_item('Progetti', '/')
                    ui.breadcrumb_item('Impostazioni')

        with section('Avatar', 'Icona, iniziali o immagine; grigio se non indichi un colore.'):
            ui.avatar('person', size='sm')
            ui.avatar('person')
            ui.avatar('person', size='lg')
            ui.avatar('favorite', color='primary')
            ui.avatar('eco', color='green', text_color='white', rounded=True)
            with ui.avatar():
                ui.label('MR')
            with ui.row().classes('gap-0 -space-x-2'):
                for seed in [11, 22, 33]:
                    with ui.avatar().classes('ring-2 ring-white dark:ring-black'):
                        ui.image(f'https://picsum.photos/id/{seed}/80')

        with section('Separator'):
            with ui.column().classes('w-80 gap-3'):
                ui.label('Profilo')
                ui.separator()
                with ui.row().classes('h-5 items-center gap-3'):
                    ui.label('Home')
                    ui.separator().props('vertical')
                    ui.label('Temi')
                    ui.separator().props('vertical')
                    ui.label('Impostazioni')

        with section('Skeleton', 'Segnaposto mentre i dati si caricano.'):
            with ui.row(align_items='center'):
                ui.skeleton('QAvatar')
                with ui.column().classes('gap-1'):
                    ui.skeleton('text').classes('w-48')
                    ui.skeleton('text').classes('w-32')
            ui.skeleton('QInput').classes('w-48')
            ui.skeleton('QBtn', animation='wave')

        with section('Spinner e progresso circolare'):
            ui.spinner()
            ui.spinner(size='lg')
            ui.spinner('dots', size='lg')
            ui.spinner(size='lg', color='green')
            progress = ui.slider(min=0, max=1, step=0.01, value=0.4).classes('w-40')
            ui.circular_progress(size='64px').bind_value_from(progress, 'value')
            ui.circular_progress(0.7, size='64px', color='green')
            ui.circular_progress(show_value=False, size='32px').props('indeterminate')

        with section('Sheet', 'Un pannello temporaneo che galleggia sopra la pagina.'):
            for side, label in [('right', 'Destra'), ('left', 'Sinistra'), ('top', 'Alto'), ('bottom', 'Basso')]:
                with ui.sheet(side).props('aria-label="Modifica profilo"') as sheet:
                    with ui.column().classes('gap-0'):
                        ui.label('Modifica profilo').classes('text-base font-medium')
                        ui.label('Premi Salva quando hai finito.').classes('opacity-60')
                    ui.input('Email', value='ada@example.com').classes('w-full')
                    ui.input('Utente', value='ada').classes('w-full')
                    with ui.column().classes('w-full mt-auto gap-2'):
                        ui.button('Salva', on_click=sheet.close).classes('w-full')
                        ui.button('Annulla', variant='outline', on_click=sheet.close).classes('w-full')
                ui.button(label, variant='outline', on_click=sheet.open)

        with section('Popover', 'ui.popup si apre al click, ora con il look del popover di shadcn.'):
            with ui.button('Dimensioni', variant='outline'):
                with ui.popup() as popup:
                    with ui.column().classes('gap-0.5'):
                        ui.label('Dimensioni').classes('font-medium')
                        ui.label('Imposta le dimensioni del livello.').classes('opacity-60')
                    ui.input('Larghezza', value='100%').classes('w-full')
                    ui.input('Altezza', value='25px').classes('w-full')
                    ui.button('Salva', on_click=popup.close)

        with section('Hover card', 'Passa sopra un profilo: puoi anche entrare nella scheda e cliccare.'):
            for side, name in [('bottom', '@ada'), ('right', '@grace')]:
                with ui.button(name, variant='link'):
                    with ui.hover_card(side=side):
                        with ui.row(wrap=False).classes('gap-3'):
                            with ui.avatar():
                                ui.label(name[1].upper())
                            with ui.column().classes('gap-1 items-start'):
                                ui.label(name).classes('font-medium')
                                ui.label('Matematica e programmatrice.')
                                ui.button('Segui', size='sm', on_click=lambda n=name: ui.notify(f'Ora segui {n}'))

        with section('Native select', 'La lista la disegna il browser: comoda sui telefoni.'):
            ui.native_select({'Frutta': ['Mela', 'Pera'], 'Verdura': {'c': 'Carota'}},
                             label='Cibo', placeholder='Scegli un alimento').classes('w-48')
            ui.native_select(['Italia', 'Francia'], label='Paese', value='Italia', size='sm').classes('w-48')

        with section('Input OTP', 'Il codice giusto è 123456. Prova anche a incollare "123-456".'):
            def check() -> None:
                if otp.value == '123456':
                    otp.error = None
                    ui.notify('Accesso verificato', type='positive')
                else:
                    otp.value = ''
                    otp.error = 'Codice errato, riprova.'

            with ui.card().classes('w-full max-w-sm items-stretch'):
                with ui.column().classes('gap-1'):
                    ui.label('Verifica il codice').classes('text-base font-medium')
                    ui.label('Lo abbiamo inviato a m@example.com.').classes('text-sm opacity-60')
                with ui.column().classes('items-stretch gap-2'):
                    with ui.row().classes('items-center justify-between'):
                        ui.label('Codice di verifica').classes('text-sm font-medium')
                        ui.button('Invia di nuovo', icon='refresh', variant='outline', size='xs',
                                  on_click=lambda: ui.notify('Nuovo codice inviato'))
                    otp = ui.input_otp(groups=[3, 3], on_complete=check).props('aria-label="Codice di verifica"') \
                        .classes('**:data-[slot=input-otp-slot]:h-11 **:data-[slot=input-otp-slot]:text-xl')
                    ui.link('Non ho più accesso a questa email', '#').classes('text-sm text-inherit! opacity-60')
                with ui.card_actions().props('vertical'):
                    ui.button('Verifica', on_click=check)
                    ui.label('Problemi di accesso? Contatta il supporto.').classes('text-sm opacity-60')
            ui.input_otp(4, label='Codice invito', pattern='alphanumeric')

        with section('Toast', 'Premi più volte: i messaggi si impilano e si aprono al passaggio del mouse.'):
            ui.button('Elimina file', variant='outline', on_click=lambda: ui.toast(
                'File eliminato', description='report.pdf è nel cestino.',
                action='Annulla', on_action=lambda: ui.toast('File ripristinato', type='success')))

            async def upload() -> None:
                toast = ui.toast('Caricamento in corso...', type='loading')
                await asyncio.sleep(2)
                toast.title = 'Caricamento completato'
                toast.type = 'success'

            ui.button('Carica', variant='outline', on_click=upload)
            for type_ in ['success', 'info', 'warning', 'error']:
                ui.button(type_, variant='outline',
                          on_click=lambda t=type_: ui.toast(f'Messaggio "{t}"', description='Con una descrizione.', type=t))
            ui.button('ui.notify', variant='secondary',
                      on_click=lambda: ui.notify('Salvato', type='positive', close_button='Chiudi'))

        with section('Menubar', 'Con un menu aperto, passa sopra gli altri o usa le frecce.'):
            with ui.menubar():
                with ui.menubar_menu('File'):
                    ui.menu_item('Nuova scheda', lambda: ui.notify('Nuova scheda'))
                    ui.menu_item('Apri', lambda: ui.notify('Apri'))
                    ui.separator()
                    ui.menu_item('Stampa', lambda: ui.notify('Stampa'))
                with ui.menubar_menu('Modifica'):
                    ui.menu_item('Annulla', lambda: ui.notify('Annulla'))
                    ui.menu_item('Ripeti', lambda: ui.notify('Ripeti'))
                with ui.menubar_menu('Vista'):
                    ui.menu_item('Schermo intero', lambda: ui.notify('Schermo intero'))

        with section('Navigation menu', 'Per la barra di un sito: link semplici o pannelli.'):
            with ui.navigation_menu():
                with ui.navigation_menu_item('Componenti'):
                    with ui.element('div').classes('grid grid-cols-2 gap-1 w-96'):
                        ui.navigation_menu_link('Pulsante', '#', description="Avvia un'azione.")
                        ui.navigation_menu_link('Card', '#', description='Raggruppa contenuti.')
                        ui.navigation_menu_link('Dialog', '#', description='Chiede una conferma.')
                        ui.navigation_menu_link('Toast', '#', description='Un messaggio breve.')
                ui.navigation_menu_item('Documentazione', '#', active=True)
                ui.navigation_menu_item('Prezzi', '#')

        with section('Attachment', 'Un file con il suo stato; i pulsanti a destra sono normali ui.button.').classes('items-start'):
            for title, description, state in [('relazione.pdf', '2,4 MB', 'done'),
                                              ('video.mp4', 'Caricamento · 64%', 'uploading'),
                                              ('archivio.zip', 'Caricamento non riuscito', 'error')]:
                with ui.attachment(title, description=description, state=state) as attachment:
                    ui.button(icon='close', variant='ghost', size='icon-xs', on_click=attachment.delete) \
                        .props(f'aria-label="Rimuovi {title}"')
            ui.attachment('fattura.pdf', description='Cliccabile', on_click=lambda: ui.notify('Anteprima'))
            ui.attachment('montagna.jpg', image='https://picsum.photos/id/29/640/360', orientation='vertical')

        with section('Chat: bubble, marker e chat message'):
            with ui.column().classes('w-full max-w-md gap-3'):
                ui.marker('Oggi', variant='separator')
                ui.chat_message('Hai pubblicato la nuova versione?', name='Ada', stamp='10:41',
                                avatar='https://picsum.photos/id/64/80/80')
                ui.chat_message(['Sì, cinque minuti fa.', 'Funziona tutto.'], stamp='10:42', sent=True)
                bubble = ui.bubble('Ottimo lavoro!', variant='secondary', reactions=['🎉'])
                ui.button('Aggiungi una reazione', variant='outline', size='xs',
                          on_click=lambda: bubble.set_reactions(['🎉', '👍']))
                with ui.marker().props('role=status'):
                    ui.spinner(size='1em')
                    ui.label('Ada sta scrivendo...')
            with ui.column().classes('gap-2'):
                for variant in ['default', 'secondary', 'muted', 'tinted', 'outline', 'ghost', 'destructive']:
                    ui.bubble(variant, variant=variant)

        with section('Questionnaire', 'Una domanda alla volta. Puoi rispondere anche con i tasti numerici.'):
            with ui.card().classes('w-96 max-w-full items-stretch'):
                ui.questionnaire([
                    {'name': 'progetto', 'title': 'Cosa costruiamo adesso?', 'description': 'Scegli una risposta.',
                     'options': {'sito': {'label': 'Il sito', 'description': 'Home e documentazione.'},
                                 'app': {'label': 'Una app', 'description': 'Un esempio completo.'}},
                     'input': 'Altra risposta', 'required': True},
                    {'name': 'funzioni', 'title': 'Quali funzioni ti servono?', 'options': ['Ricerca', 'Esportazione', 'Temi'],
                     'multiple': True},
                    {'name': 'commento', 'title': 'Vuoi aggiungere qualcosa?', 'input': 'Il tuo commento'},
                ], shortcuts=True, on_submit=lambda e: ui.notify(f'Risposte: {e.value}')).props(
                    'previous-label="Indietro" skip-label="Salta" next-label="Avanti" submit-label="Invia" '
                    'progress-label="Domanda {current} di {total}" error-message="Rispondi alla domanda."')

        with section('Chart', 'Disegnati con ECharts; passa sopra per i valori.').classes('items-start'):
            visits = [{'mese': 'Gen', 'computer': 186, 'telefono': 80}, {'mese': 'Feb', 'computer': 305, 'telefono': 200},
                      {'mese': 'Mar', 'computer': 237, 'telefono': 120}, {
                          'mese': 'Apr', 'computer': 73, 'telefono': 190},
                      {'mese': 'Mag', 'computer': 209, 'telefono': 130}]
            series = {'computer': 'Computer', 'telefono': 'Telefono'}
            with ui.element('div').classes('grid sm:grid-cols-2 gap-4 w-full'):
                for title, options in {
                    'Barre': {'y': series},
                    'Area': {'type': 'area', 'y': series, 'stacked': True},
                    'Linee': {'type': 'line', 'y': series},
                    'Barre orizzontali': {'y': 'computer', 'horizontal': True},
                    'Ciambella': {'type': 'donut', 'y': 'computer',
                                  'on_click': lambda e: ui.notify(f'{e.name}: {e.value}')},
                    'Radar': {'type': 'radar', 'y': series},
                }.items():
                    with ui.card().classes('items-stretch'):
                        ui.label(title).classes('font-medium')
                        ui.chart(visits, x='mese', **options)

        with section('Accanto a Quasar', 'Questi componenti non sono ancora rifatti.'):
            with ui.column():
                with ui.button_group():
                    ui.button('Uno', variant='outline')
                    ui.button('Due', variant='outline')
                    ui.button('Tre', variant='outline')
                ui.color_input('Colore', value='#4f46e5', preview=True)


@ui.page('/drawer')
def drawer_page() -> None:
    ui.page_title('Header, drawer e footer in stile shadcn')
    dark = ui.dark_mode(False)
    with ui.left_drawer() as drawer:
        with ui.list().classes('w-full'):
            for title, icon in [('Panoramica', 'home'), ('Ordini', 'list'), ('Impostazioni', 'settings')]:
                with ui.item(on_click=lambda title=title: ui.notify(title)) as item:
                    with ui.item_section().props('avatar'):
                        ui.icon(icon)
                    with ui.item_section():
                        ui.item_label(title)
                if title == 'Panoramica':
                    item.props('active')
            with ui.expansion('Archivio', icon='folder').classes('w-full'):
                ui.item('Fatture', on_click=lambda: ui.notify('Fatture'))
                ui.item('Contratti', on_click=lambda: ui.notify('Contratti'))
    with ui.header().classes('items-center'):
        ui.button(icon='menu', variant='ghost', on_click=drawer.toggle).props('aria-label=Menu')
        with ui.breadcrumb():
            ui.breadcrumb_item('Demo', '/')
            ui.breadcrumb_item('Drawer')
        ui.space()
        ui.button('Tema', variant='outline', on_click=dark.toggle)
        ui.avatar('person')
    with ui.footer().classes('items-center'):
        ui.label('Footer').classes('text-sm opacity-60')
    ui.label('Contenuto della pagina')
    ui.label('Restringi la finestra: il pannello si apre sopra la pagina.').classes('text-sm opacity-60')


ui.run(title='Componenti in stile shadcn', language='it', port=8123, show=False, reload=False)
