import { computed, onMounted, ref } from "vue";

// as in link.js: window.path_prefix is only set after the app has been mounted
export function useUrl(props) {
  const prefix = ref("");
  onMounted(() => setTimeout(() => (prefix.value = window.path_prefix ?? "")));
  return computed(() => (props.href?.startsWith("/") ? prefix.value : "") + props.href);
}

export const LINK =
  "sk:box-border sk:cursor-pointer sk:text-inherit sk:no-underline sk:outline-none sk:transition-colors sk:hover:bg-muted sk:focus:bg-muted sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50";
