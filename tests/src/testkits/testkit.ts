import type { TestkitBase } from './adapters/testkit-base';

export type Testkit<T> = (driver: TestkitBase) => T;
