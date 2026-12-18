# Public API

## createMmkvStore

Kind: `function`
Module: `src/features/local-persistence/adapters/createMmkvStore.ts`
Source: `src/features/local-persistence/adapters/createMmkvStore.ts:10:1`

Create an ordinary synchronous MMKV store without touching native code at module evaluation.

### Signatures

- `(options: MmkvStoreOptions) => LocalStorePort`
  - options: `MmkvStoreOptions`
  - returns: `LocalStorePort`

## createMmkvStores

Kind: `function`
Module: `src/features/local-persistence/adapters/createMmkvStores.ts`
Source: `src/features/local-persistence/adapters/createMmkvStores.ts:6:1`

Create the named cache, settings, and state stores isolated under one explicit namespace.

### Signatures

- `(options: MmkvStoresOptions) => MmkvStores`
  - options: `MmkvStoresOptions`
  - returns: `MmkvStores`

## MmkvStoreOptions

Kind: `type`
Module: `src/types/mmkv.ts`
Source: `src/types/mmkv.ts:4:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |

## MmkvStores

Kind: `type`
Module: `src/types/mmkv.ts`
Source: `src/types/mmkv.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cache | property | `LocalStorePort` | yes |  |
| settings | property | `LocalStorePort` | yes |  |
| state | property | `LocalStorePort` | yes |  |

## MmkvStoresOptions

Kind: `type`
Module: `src/types/mmkv.ts`
Source: `src/types/mmkv.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| namespace | property | `string` | yes |  |
