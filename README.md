# cbor-test-utils

Custom test matchers for testing CBOR data structures.

## Matchers

### `toBeCbor(expected?)`

Asserts that a `Uint8Array` contains valid CBOR data. When called with an expected value, also asserts that the decoded value matches.

```ts
const data = new Uint8Array([0x63, 0x66, 0x6f, 0x6f]);
expect(data).toBeCbor();

const encoded = encode({ name: "alice", age: 30 });
expect(encoded).toBeCbor({ name: "alice", age: 30 });

expect({ payload: data }).toEqual({ payload: expect.toBeCbor() });
expect({ payload: encoded }).toEqual({
  payload: expect.toBeCbor({ name: "alice", age: 30 }),
});
```

## Packages

| Package                                | Description              |
| -------------------------------------- | ------------------------ |
| [vitest-cbor](./packages/vitest-cbor/) | CBOR matchers for Vitest |

## License

MIT
