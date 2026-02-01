# cbor-test-utils

Custom test matchers for testing CBOR data structures.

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
const data = encode({ name: "alice", age: 30 });
expect(data).toCborDecodeTo({ name: "alice", age: 30 });

expect({ data: encode(123) }).toEqual({
  data: expect.toCborDecodeTo(123),
});
```

### `toBeCborEncodedOf(expected)`

Asserts that a `Uint8Array` is the exact CBOR encoding of the expected value.

```ts
const data = encode([1, 2, 3]);
expect(data).toBeCborEncodedOf([1, 2, 3]);

expect({ payload: data }).toEqual({
  payload: expect.toBeCborEncodedOf([1, 2, 3]),
});
```

## Packages

| Package | Description |
| ------- | ----------- |
| [vitest-cbor](./packages/vitest-cbor/) | CBOR matchers for Vitest |
| jest-cbor | CBOR matchers for Jest (coming soon) |

## License

MIT
