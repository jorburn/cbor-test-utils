import { encode } from "cbor2";

function encodeSequence(...values: unknown[]): Uint8Array {
  const encoded = values.map((v) => encode(v));
  const totalLength = encoded.reduce((sum, arr) => sum + arr.length, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;
  for (const arr of encoded) {
    result.set(arr, offset);
    offset += arr.length;
  }
  return result;
}
import { describe, expect, it } from "vitest";

import * as matchers from "../matchers";

expect.extend(matchers);

describe("toBeCbor", () => {
  it("valid CBOR passes", () => {
    const validCbor = new Uint8Array([0x01]);
    expect(validCbor).toBeCbor();
  });

  it("invalid CBOR fails", () => {
    const invalidCbor = new Uint8Array([0x1f]); // incomplete indefinite length
    expect(() => expect(invalidCbor).toBeCbor()).toThrow();
  });

  it("negated matcher works", () => {
    const invalidCbor = new Uint8Array([0x1f]);
    expect(invalidCbor).not.toBeCbor();
  });

  describe("as asymmetric matcher", () => {
    it("works inside toEqual", () => {
      const obj = { name: "test", data: encode(123) };
      expect(obj).toEqual({
        name: "test",
        data: expect.toBeCbor(),
      });
    });

    it("works in arrays", () => {
      const arr = [encode("first"), encode("second")];
      expect(arr).toEqual([expect.toBeCbor(), expect.toBeCbor()]);
    });
  });

  describe("with expected value", () => {
    it("matches encoded integer", () => {
      const encoded = encode(42);
      expect(encoded).toBeCbor(42);
    });

    it("matches encoded string", () => {
      const encoded = encode("hello");
      expect(encoded).toBeCbor("hello");
    });

    it("matches encoded object", () => {
      const obj = { a: 1, b: 2 };
      const encoded = encode(obj);
      expect(encoded).toBeCbor(obj);
    });

    it("matches encoded array", () => {
      const arr = [true, false, null];
      const encoded = encode(arr);
      expect(encoded).toBeCbor(arr);
    });

    it("fails on mismatch", () => {
      const encoded = encode(42);
      expect(() => expect(encoded).toBeCbor(43)).toThrow();
    });

    describe("as asymmetric matcher", () => {
      it("works inside toEqual", () => {
        const obj = { name: "test", data: encode(123) };
        expect(obj).toEqual({
          name: "test",
          data: expect.toBeCbor(123),
        });
      });

      it("works in arrays", () => {
        const arr = [encode("first"), encode("second")];
        expect(arr).toEqual([
          expect.toBeCbor("first"),
          expect.toBeCbor("second"),
        ]);
      });
    });
  });
});

describe("toBeCborSequence", () => {
  it("valid CBOR sequence passes", () => {
    const sequence = encodeSequence(1, 2, 3);
    expect(sequence).toBeCborSequence();
  });

  it("single item sequence passes", () => {
    const sequence = encodeSequence("hello");
    expect(sequence).toBeCborSequence();
  });

  it("invalid CBOR fails", () => {
    const invalidCbor = new Uint8Array([0x1f]); // incomplete indefinite length
    expect(() => expect(invalidCbor).toBeCborSequence()).toThrow();
  });

  it("negated matcher works", () => {
    const invalidCbor = new Uint8Array([0x1f]);
    expect(invalidCbor).not.toBeCborSequence();
  });

  describe("as asymmetric matcher", () => {
    it("works inside toEqual", () => {
      const obj = { name: "test", data: encodeSequence(1, 2, 3) };
      expect(obj).toEqual({
        name: "test",
        data: expect.toBeCborSequence(),
      });
    });

    it("works in arrays", () => {
      const arr = [encodeSequence("a", "b"), encodeSequence(1, 2)];
      expect(arr).toEqual([expect.toBeCborSequence(), expect.toBeCborSequence()]);
    });
  });

  describe("with expected value", () => {
    it("matches sequence of integers", () => {
      const sequence = encodeSequence(1, 2, 3);
      expect(sequence).toBeCborSequence([1, 2, 3]);
    });

    it("matches sequence of strings", () => {
      const sequence = encodeSequence("hello", "world");
      expect(sequence).toBeCborSequence(["hello", "world"]);
    });

    it("matches sequence of mixed types", () => {
      const sequence = encodeSequence(42, "test", { a: 1 }, [true, false]);
      expect(sequence).toBeCborSequence([42, "test", { a: 1 }, [true, false]]);
    });

    it("fails on mismatch", () => {
      const sequence = encodeSequence(1, 2, 3);
      expect(() => expect(sequence).toBeCborSequence([1, 2, 4])).toThrow();
    });

    describe("as asymmetric matcher", () => {
      it("works inside toEqual", () => {
        const obj = { name: "test", data: encodeSequence(1, 2, 3) };
        expect(obj).toEqual({
          name: "test",
          data: expect.toBeCborSequence([1, 2, 3]),
        });
      });

      it("works in arrays", () => {
        const arr = [encodeSequence("a", "b"), encodeSequence(1, 2)];
        expect(arr).toEqual([
          expect.toBeCborSequence(["a", "b"]),
          expect.toBeCborSequence([1, 2]),
        ]);
      });
    });
  });
});
