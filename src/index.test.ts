import { expect, mock, test } from 'bun:test';

interface FakeMmkv {
  getString(key: string): string | undefined;
  remove(key: string): boolean;
  set(key: string, value: string): void;
}

const instances = new Map<string, Map<string, string>>();
const failures = { create: false, operation: false };

void mock.module('react-native-mmkv', () => ({
  createMMKV: ({ id }: { id: string }): FakeMmkv => {
    if (failures.create) throw new Error('native module missing');
    const values = instances.get(id) ?? new Map<string, string>();
    instances.set(id, values);

    return {
      getString: (key) => {
        if (failures.operation) throw new Error(`failed reading ${key}`);
        return values.get(key);
      },
      remove: (key) => {
        if (failures.operation) throw new Error(`failed removing ${key}`);
        return values.delete(key);
      },
      set: (key, value) => {
        if (failures.operation) throw new Error(`failed writing ${key}=${value}`);
        values.set(key, value);
      },
    };
  },
}));

const { createMmkvStore, createMmkvStores } = await import('./index.js');

test('reads, writes, and removes ordinary values synchronously', () => {
  const store = createMmkvStore({ id: 'roundtrip' });

  expect(store.read('missing')).toEqual({ data: undefined, ok: true });
  expect(store.write('theme', 'golden')).toEqual({ data: undefined, ok: true });
  expect(store.read('theme')).toEqual({ data: 'golden', ok: true });
  expect(store.remove('theme')).toEqual({ data: undefined, ok: true });
  expect(store.read('theme')).toEqual({ data: undefined, ok: true });
});

test('isolates named state, settings, and cache stores by namespace', () => {
  const first = createMmkvStores({ namespace: 'app.account-1' });
  const second = createMmkvStores({ namespace: 'app.account-2' });

  void first.state.write('key', 'state');
  void first.settings.write('key', 'settings');
  void first.cache.write('key', 'cache');

  expect(first.state.read('key')).toEqual({ data: 'state', ok: true });
  expect(first.settings.read('key')).toEqual({ data: 'settings', ok: true });
  expect(first.cache.read('key')).toEqual({ data: 'cache', ok: true });
  expect(second.state.read('key')).toEqual({ data: undefined, ok: true });
  expect([...instances.keys()]).toContain('app.account-1.state');
});

test('normalizes operation failures without leaking keys or values', () => {
  const store = createMmkvStore({ id: 'failing' });
  failures.operation = true;

  const results = [store.read('secret-key'), store.write('secret-key', 'secret-value')];
  const removal = store.remove('secret-key');
  failures.operation = false;

  expect(results).toEqual([
    { error: { code: 'read_failed', message: 'Local persistence operation failed.' }, ok: false },
    { error: { code: 'write_failed', message: 'Local persistence operation failed.' }, ok: false },
  ]);
  expect(removal).toEqual({
    error: { code: 'remove_failed', message: 'Local persistence operation failed.' },
    ok: false,
  });
});

test('reports unavailable native storage as a normalized error', () => {
  failures.create = true;
  const store = createMmkvStore({ id: 'unavailable' });
  failures.create = false;

  expect(store.read('key')).toEqual({
    error: { code: 'unavailable', message: 'MMKV is unavailable.' },
    ok: false,
  });
});
