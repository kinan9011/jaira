// The one short message of the page. A new one replaces the old.
export interface ToastAction {
  label: string;
  run: () => void;
}

export const toasts = $state<{ now: { text: string; actions: ToastAction[]; left: number } | null }>({ now: null });

// stay: it reports that something did not work, and stays until closed.
export function say(text: string, actions: ToastAction[] = [], stay = false) {
  const all = stay ? [...actions, { label: 'Close', run: () => {} }] : actions;
  toasts.now = { text, actions: all, left: stay ? Infinity : all.length ? 8000 : 5000 };
}
