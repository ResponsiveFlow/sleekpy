// The message surface of the bubble of shadcn (MIT, see LICENSE-shadcn-vue) in the style "nova",
// shared by ui.bubble and ui.chat_message.
export const SURFACE =
  "sk:relative sk:box-border sk:min-w-0 sk:rounded-xl sk:border sk:px-3 sk:py-2 " +
  "sk:text-sm sk:leading-relaxed sk:wrap-anywhere";

// 80% of the container, but not less than 16rem: else a container which is only as wide as its content wraps short texts
export const MAX_WIDTH = "sk:max-w-[max(80%,min(100%,16rem))]";

export const VARIANTS = {
  default: "sk:border-transparent sk:bg-primary sk:text-primary-foreground",
  secondary: "sk:border-transparent sk:bg-secondary sk:text-secondary-foreground",
  muted: "sk:border-transparent sk:bg-muted sk:text-foreground",
  tinted:
    "sk:border-transparent sk:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] " +
    "sk:dark:bg-[oklch(from_var(--primary)_0.3_calc(c*0.4)_h)] sk:text-foreground",
  outline: "sk:border-border sk:bg-background sk:text-foreground",
  ghost: "",
  destructive: "sk:border-transparent sk:bg-destructive/10 sk:dark:bg-destructive/20 sk:text-destructive",
};
