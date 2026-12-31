from ..element import Element


class Separator(Element, component='separator.js', default_classes='sleekpy-separator'):

    def __init__(self) -> None:
        """Separator

        This element is based on the `shadcn-vue separator <https://www.shadcn-vue.com/docs/components/separator>`_
        and supports the props of Quasar's QSeparator like "vertical", "inset", "spaced", "color", "size" and "dark".

        It serves as a separator for cards, menus and other component containers and is similar to HTML's <hr> tag.
        """
        super().__init__()

    def _render_markdown(self) -> str:
        return '---'
