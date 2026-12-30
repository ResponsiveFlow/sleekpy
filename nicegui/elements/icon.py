from ..defaults import DEFAULT_PROP, resolve_defaults
from .mixins.color_elements import TextColorElement
from .mixins.name_element import NameElement


class Icon(NameElement, TextColorElement):

    @resolve_defaults
    def __init__(self,
                 name: str,
                 *,
                 size: str | None = DEFAULT_PROP | None,
                 color: str | None = DEFAULT_PROP | None,
                 ) -> None:
        """Icon

        This element is based on Quasar's `QIcon <https://quasar.dev/vue-components/icon>`_ component.

        Names starting with "lucide:" show an icon from `Lucide <https://lucide.dev/icons>`_, e.g. ``lucide:circle-plus``.
        Names from `Material Icons <https://fonts.google.com/icons?icon.set=Material+Icons>`_ can be used as well:
        the most common ones show their Lucide equivalent, all others the original icon.
        Put "material:" in front of a name to always get the original icon, e.g. ``material:add_circle``.

        :param name: name of the icon (e.g. ``lucide:circle-plus`` or ``add_circle``)
        :param size: size in CSS units, including unit name or standard size name (xs|sm|md|lg|xl), examples: 16px, 2rem
        :param color: icon color (either a Quasar, Tailwind, or CSS color or ``None``, default: ``None``)
        """
        super().__init__(tag='q-icon', name=name, text_color=color)

        self._props.set_optional('size', size)

    def _displayed_contents(self, *, only_visible: bool) -> list:
        return [*super()._displayed_contents(only_visible=only_visible), self._props.get('name')]
