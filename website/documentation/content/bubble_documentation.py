from nicegui import ui

from . import doc


@doc.demo(ui.bubble)
def main_demo() -> None:
    with ui.column().classes('w-full'):
        ui.bubble('Can you check the logs?', variant='secondary')
        ui.bubble('Sure, I am on it.', align='end')


@doc.demo('Variants', '''
    The `variant` parameter defines the look of a bubble.
    The "ghost" variant has no frame and uses the whole width, e.g. for long answers.
''')
def variants() -> None:
    ui.bubble('Default')
    ui.bubble('Secondary', variant='secondary')
    ui.bubble('Muted', variant='muted')
    ui.bubble('Tinted', variant='tinted')
    ui.bubble('Outline', variant='outline')
    ui.bubble('Ghost', variant='ghost')
    ui.bubble('Destructive', variant='destructive')


@doc.demo('Reactions', '''
    Pass `reactions` to show emojis on the edge of a bubble.
    Assign a new list or call `set_reactions` to change them.
''')
def reactions() -> None:
    bubble = ui.bubble('Deployed!', variant='secondary', reactions=['🎉'])
    ui.button('Like', on_click=lambda: bubble.set_reactions([*bubble.reactions, '👍']))


@doc.demo('Content', '''
    A bubble can contain other elements.
    The text is plain text and keeps its line breaks; use `ui.markdown` for formatted text.
''')
def content() -> None:
    ui.bubble('First line\nSecond line', variant='secondary')
    with ui.bubble(variant='outline'):
        ui.markdown('**Bold**, a [link](https://nicegui.io) and `code`.')


@doc.demo('Streaming', '''
    Set or extend `text` to show an answer while it arrives.
''')
def streaming() -> None:
    import asyncio

    async def answer() -> None:
        bubble.text = ''
        for word in 'This answer arrives one word at a time.'.split():
            bubble.text += word + ' '
            await asyncio.sleep(0.2)

    ui.button('Ask', on_click=answer)
    bubble = ui.bubble('...', variant='muted')


doc.reference(ui.bubble)
