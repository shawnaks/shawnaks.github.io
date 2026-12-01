import { describe, expect, it, vi } from 'vitest';
import { popDialog, pushDialog } from './dialogStack';

type Listener = (event: KeyboardEvent) => void;

const listeners = new Set<Listener>();

vi.stubGlobal('document', {
  addEventListener: (_type: string, listener: Listener) => listeners.add(listener),
  removeEventListener: (_type: string, listener: Listener) => listeners.delete(listener),
});

function pressEscape() {
  const event = { key: 'Escape', preventDefault: vi.fn() };
  for (const listener of [...listeners]) listener(event as unknown as KeyboardEvent);
  return event;
}

describe('dialogStack', () => {
  it('gives Escape to the top dialog only, then pops down the stack', () => {
    const first = vi.fn();
    const second = vi.fn();
    const removeFirst = pushDialog(first);
    pushDialog(second);

    expect(listeners.size).toBe(1);

    const topEvent = pressEscape();
    expect(second).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();
    expect(topEvent.preventDefault).toHaveBeenCalledTimes(1);

    popDialog();
    const nextEvent = pressEscape();
    expect(first).toHaveBeenCalledTimes(1);
    expect(nextEvent.preventDefault).toHaveBeenCalledTimes(1);

    popDialog();
    expect(listeners.size).toBe(0);

    const ignored = pressEscape();
    expect(ignored.preventDefault).not.toHaveBeenCalled();
    removeFirst();
    expect(listeners.size).toBe(0);
  });

  it('removes a specific dialog without disturbing the entry above it', () => {
    const first = vi.fn();
    const second = vi.fn();
    const removeFirst = pushDialog(first);
    pushDialog(second);

    removeFirst();
    pressEscape();
    expect(second).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();

    popDialog();
    expect(listeners.size).toBe(0);
  });
});
