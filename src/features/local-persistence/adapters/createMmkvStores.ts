import type { MmkvStores, MmkvStoresOptions } from '../../../types/mmkv.js';

import { createMmkvStore } from './createMmkvStore.js';

/*** Create the named cache, settings, and state stores isolated under one explicit namespace. */
export function createMmkvStores(options: MmkvStoresOptions): MmkvStores {
  return {
    cache: createMmkvStore({ id: `${options.namespace}.cache` }),
    settings: createMmkvStore({ id: `${options.namespace}.settings` }),
    state: createMmkvStore({ id: `${options.namespace}.state` }),
  };
}
