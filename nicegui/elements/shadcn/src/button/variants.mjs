// Based on the button of shadcn-vue (MIT, see LICENSE-shadcn-vue) in the style "nova".
// Differences: fixed heights are minimum heights so that buttons can contain arbitrary NiceGUI elements,
// and disabled buttons keep pointer events so that tooltips still work.

export const BASE =
  "sk:inline-flex sk:items-center sk:justify-center sk:gap-1.5 sk:shrink-0 sk:relative sk:align-middle " +
  "sk:text-sm sk:font-medium sk:whitespace-nowrap sk:outline-none " +
  "sk:cursor-pointer sk:select-none " +
  // pressing moves the button down by 1px, except if it opens a popup
  "sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px " +
  "sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 " +
  // Quasar sets the opacity of [disabled] with !important
  "sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed";

export const VARIANTS = {
  default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/80",
  destructive:
    "sk:bg-destructive/10 sk:text-destructive sk:not-data-disabled:hover:bg-destructive/20 " +
    "sk:dark:bg-destructive/20 sk:dark:not-data-disabled:hover:bg-destructive/30 " +
    "sk:focus-visible:border-destructive/40 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
  outline:
    "sk:border sk:border-border sk:bg-background sk:text-foreground " +
    "sk:not-data-disabled:hover:bg-muted sk:aria-expanded:bg-muted " +
    "sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
  secondary:
    "sk:bg-secondary sk:text-secondary-foreground " +
    "sk:not-data-disabled:hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
  ghost:
    "sk:not-data-disabled:hover:bg-muted sk:not-data-disabled:hover:text-foreground sk:aria-expanded:bg-muted " +
    "sk:dark:not-data-disabled:hover:bg-muted/50",
  link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline",
};

// Used instead of a variant if the color is given by the user.
// The color itself is not animated, because the CSS of Tailwind classes can arrive after the button has been rendered.
const TRANSITION = "sk:transition-[box-shadow,translate,filter]";
export const FILLED = TRANSITION + " sk:not-data-disabled:hover:brightness-90";
export const COLORED_OUTLINE = TRANSITION + " sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10";
export const COLORED_TEXT = TRANSITION + " sk:not-data-disabled:hover:bg-current/10";

export const SIZES = {
  xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
  sm: "sk:min-h-7 sk:min-w-7 sk:gap-1 sk:px-2.5 sk:text-[0.8rem]",
  default: "sk:min-h-8 sk:min-w-8 sk:px-2.5 sk:py-1",
  lg: "sk:min-h-9 sk:min-w-9 sk:px-2.5 sk:py-1",
};

export const ICON_SIZES = {
  xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
  sm: "sk:min-h-7 sk:min-w-7 sk:p-1",
  default: "sk:min-h-8 sk:min-w-8 sk:p-1",
  lg: "sk:min-h-9 sk:min-w-9 sk:p-1",
};

// Quasar names (as in `.props('size=md')`) without a shadcn counterpart
export const SIZE_ALIASES = { md: "default", xl: "lg" };
export const SMALLER = { lg: "default", default: "sm", sm: "xs", xs: "xs" };
