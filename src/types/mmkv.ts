import type { LocalStorePort } from '@ankhorage/store';

/** Options for one named MMKV-backed ordinary local store. */
export interface MmkvStoreOptions {
  /** The MMKV instance identifier. Distinct identifiers isolate stores, apps, and accounts. */
  readonly id: string;
}

/** Options for the standard set of named MMKV-backed stores of one app or account scope. */
export interface MmkvStoresOptions {
  /** The explicit app or account scope that prefixes every named store identifier. */
  readonly namespace: string;
}

/** The named ordinary local stores for cache, settings, and persisted application state. */
export interface MmkvStores {
  readonly cache: LocalStorePort;
  readonly settings: LocalStorePort;
  readonly state: LocalStorePort;
}
