export type TestkitElement = {
  $: (selector: string) => TestkitElement;
  click(): Promise<void>;
  hover(): Promise<void>;
  unhover(): Promise<void>;
  focus(): Promise<void>;
  blur(): Promise<void>;
  exist(): Promise<boolean>;
};
