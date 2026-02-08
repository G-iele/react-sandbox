import userEvent from '@testing-library/user-event';
import type { TestkitBase } from '../adapters/testkit-base';
import type { TestkitElement } from '../adapters/testkit-element';

export const createRtlAdapter = (rootElement?: HTMLElement): TestkitBase => {
  const user = userEvent.setup();

  const createElement = (root: HTMLElement | null): TestkitElement => ({
    $: (selector: string) =>
      createElement(root?.querySelector(selector) ?? null),
    click: async () => {
      if (!root) return;
      await user.click(root);
    },
    hover: async () => {
      if (!root) return;
      await user.hover(root);
    },
    unhover: async () => {
      if (!root) return;
      await user.unhover(root);
    },
    focus: async () => {
      if (!root) return;
      root.focus();
    },
    blur: async () => {
      if (!root) return;
      root.blur();
    },
    exist: async () => Boolean(root)
  });

  return {
    $: (selector: string) =>
      createElement(rootElement?.querySelector(selector) ?? document.querySelector(selector))
  };
};
