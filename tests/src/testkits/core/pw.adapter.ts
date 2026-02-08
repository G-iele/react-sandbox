import type { TestkitBase } from '../adapters/testkit-base';
import type { TestkitElement } from '../adapters/testkit-element';
import { type Page } from '@playwright/test';

export const createPwAdapter = (page: Page): TestkitBase => {
  const createElement = (
    locator: ReturnType<Page['locator']>
  ): TestkitElement => ({
    $: (selector: string) => createElement(locator.locator(selector)),
    click: () => locator.click(),
    hover: () => locator.hover(),
    unhover: () => page.mouse.move(0, 0),
    focus: () => locator.focus(),
    blur: () => page.keyboard.press('Tab'),
    exist: () => locator.isVisible()
  });

  return {
    $: (selector: string) => createElement(page.locator(selector))
  };
};
