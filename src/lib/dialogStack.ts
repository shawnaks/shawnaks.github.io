type Close = () => void;

/** Dialogs in opening order: the last one owns Escape. */
const stack: Close[] = [];

function onKeyDown(event: KeyboardEvent): void {
  if (event.key !== 'Escape') return;

  const top = stack[stack.length - 1];
  if (!top) return;

  event.preventDefault();
  top();
}

/** Push a dialog and return its cleanup; repeat pushes stack above it. */
export function pushDialog(close: Close): () => void {
  if (stack.length === 0) document.addEventListener('keydown', onKeyDown);
  stack.push(close);
  return () => popDialog(close);
}

/** Remove a dialog (the top one by default) and the listener once empty. */
export function popDialog(close?: Close): void {
  const index = close === undefined ? stack.length - 1 : stack.lastIndexOf(close);
  if (index < 0) return;

  stack.splice(index, 1);
  if (stack.length === 0) document.removeEventListener('keydown', onKeyDown);
}
