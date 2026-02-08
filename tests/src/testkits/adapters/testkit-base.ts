import type { TestkitElement } from './testkit-element';

export type TestkitBase = {
  $: (selector: string) => TestkitElement;
};
