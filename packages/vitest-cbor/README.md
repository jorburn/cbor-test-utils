# vitest-cbor

Custom Vitest matchers for testing CBOR data structures.

## Installation

```sh
npm install --save-dev vitest-cbor
```

## Setup

### Extending in a Setup File

Import `vitest-cbor/extend-expect` in your [test setup file](https://vitest.dev/config/#setupfiles):

```ts
// vitest.setup.ts
import "vitest-cbor/extend-expect";
```

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    setupFiles: ["vitest.setup.ts"],
  },
});
```

### Extending in Individual Tests

If you prefer not to use a setup file, you can extend `expect` in individual test files:

```ts
import { expect, test } from "vitest";
import * as matchers from "vitest-cbor/matchers";

expect.extend(matchers);

test("my test", () => {
  // ...
});
```

### Usage with TypeScript

When using the setup file approach, ensure your setup file is included in your `tsconfig.json`:

```json
{
  "include": ["vitest.setup.ts"]
}
```

## Matchers

### `toBeCbor()`

Asserts that a `Uint8Array` contains valid CBOR data.

```ts
const data = new Uint8Array([0x63, 0x66, 0x6f, 0x6f]);
expect(data).toBeCbor();

expect({ payload: data }).toEqual({ payload: expect.toBeCbor() });
```

### `toCborDecodeTo(expected)`

Asserts that a `Uint8Array` decodes to the expected value.

```ts
import { encode } from "cbor2";

const data = encode({ name: "alice", age: 30 });
expect(data).toCborDecodeTo({ name: "alice", age: 30 });

expect({ data: encode(123) }).toEqual({
  data: expect.toCborDecodeTo(123),
});
```

### `toBeCborEncodedOf(expected)`

Asserts that a `Uint8Array` is the exact CBOR encoding of the expected value.

```ts
import { encode } from "cbor2";

const data = encode([1, 2, 3]);
expect(data).toBeCborEncodedOf([1, 2, 3]);

expect({ payload: data }).toEqual({
  payload: expect.toBeCborEncodedOf([1, 2, 3]),
});
```
