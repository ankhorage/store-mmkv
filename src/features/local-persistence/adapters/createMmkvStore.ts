import type { LocalStoreErrorCode, LocalStorePort, LocalStoreResult } from '@ankhorage/store';
import { createMMKV, type MMKV } from 'react-native-mmkv';

import type { MmkvStoreOptions } from '../../../types/mmkv.js';

type OpenedInstance =
  | { readonly instance: MMKV; readonly ok: true }
  | { readonly ok: false };

/*** Create an ordinary synchronous MMKV store without touching native code at module evaluation. */
export function createMmkvStore(options: MmkvStoreOptions): LocalStorePort {
  const opened = openInstance(options.id);

  return {
    read: (key) => runOperation(opened, 'read_failed', (mmkv) => mmkv.getString(key)),
    remove: (key) =>
      runOperation(opened, 'remove_failed', (mmkv) => {
        mmkv.remove(key);
      }),
    write: (key, value) =>
      runOperation(opened, 'write_failed', (mmkv) => {
        mmkv.set(key, value);
      }),
  };
}

/*** Open the named MMKV instance once and record whether native storage is available. */
function openInstance(id: string): OpenedInstance {
  try {
    return { instance: createMMKV({ id }), ok: true };
  } catch {
    return { ok: false };
  }
}

/*** Run one synchronous MMKV operation and normalize failures without leaking keys or values. */
function runOperation<TData>(
  opened: OpenedInstance,
  code: Exclude<LocalStoreErrorCode, 'unavailable'>,
  operation: (mmkv: MMKV) => TData,
): LocalStoreResult<TData> {
  if (!opened.ok) {
    return { error: { code: 'unavailable', message: 'MMKV is unavailable.' }, ok: false };
  }

  try {
    return { data: operation(opened.instance), ok: true };
  } catch {
    return {
      error: { code, message: 'Local persistence operation failed.' },
      ok: false,
    };
  }
}
