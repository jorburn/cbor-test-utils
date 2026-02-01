import { encode } from "cbor2";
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
});

describe("toCborDecodeTo", () => {
  it("matches decoded integer", () => {
    const encoded = encode(42);
    expect(encoded).toCborDecodeTo(42);
  });

  it("matches decoded string", () => {
    const encoded = encode("hello");
    expect(encoded).toCborDecodeTo("hello");
  });

  it("matches decoded object", () => {
    const obj = { name: "test", value: 123 };
    const encoded = encode(obj);
    expect(encoded).toCborDecodeTo(obj);
  });

  it("matches decoded array", () => {
    const arr = [1, 2, 3];
    const encoded = encode(arr);
    expect(encoded).toCborDecodeTo(arr);
  });

  it("fails on mismatch", () => {
    const encoded = encode(42);
    expect(() => expect(encoded).toCborDecodeTo(43)).toThrow();
  });

  it("fails on invalid CBOR", () => {
    const invalid = new Uint8Array([0x1f]);
    expect(() => expect(invalid).toCborDecodeTo(42)).toThrow();
  });

  describe("with asymmetric matchers", () => {
    it("works with expect.any()", () => {
      const encoded = encode("hello");
      expect(encoded).toCborDecodeTo(expect.any(String));
    });

    it("works with expect.objectContaining()", () => {
      const obj = { name: "test", value: 123, extra: true };
      const encoded = encode(obj);
      expect(encoded).toCborDecodeTo(expect.objectContaining({ name: "test" }));
    });

    it("works with expect.arrayContaining()", () => {
      const arr = [1, 2, 3, 4, 5];
      const encoded = encode(arr);
      expect(encoded).toCborDecodeTo(expect.arrayContaining([2, 4]));
    });

    it("works with expect.stringContaining()", () => {
      const encoded = encode("hello world");
      expect(encoded).toCborDecodeTo(expect.stringContaining("world"));
    });

    it("works with expect.stringMatching()", () => {
      const encoded = encode("test123");
      expect(encoded).toCborDecodeTo(expect.stringMatching(/test\d+/));
    });
  });

  describe("as asymmetric matcher", () => {
    it("works inside toEqual", () => {
      const obj = { name: "test", value: encode(123) };
      expect(obj).toEqual({
        name: "test",
        value: expect.toCborDecodeTo(123),
      });
    });

    it("works with nested objects", () => {
      const obj = {
        user: { name: "alice" },
        data: encode({ score: 100 }),
      };
      expect(obj).toEqual({
        user: { name: "alice" },
        data: expect.toCborDecodeTo({ score: 100 }),
      });
    });

    it("works in arrays", () => {
      const arr = [encode("first"), encode("second")];
      expect(arr).toEqual([
        expect.toCborDecodeTo("first"),
        expect.toCborDecodeTo("second"),
      ]);
    });
  });
});

describe("toBeCborEncodedOf", () => {
  it("matches encoded integer", () => {
    const encoded = encode(42);
    expect(encoded).toBeCborEncodedOf(42);
  });

  it("matches encoded string", () => {
    const encoded = encode("hello");
    expect(encoded).toBeCborEncodedOf("hello");
  });

  it("matches encoded object", () => {
    const obj = { a: 1, b: 2 };
    const encoded = encode(obj);
    expect(encoded).toBeCborEncodedOf(obj);
  });

  it("matches encoded array", () => {
    const arr = [true, false, null];
    const encoded = encode(arr);
    expect(encoded).toBeCborEncodedOf(arr);
  });

  it("fails on mismatch", () => {
    const encoded = encode(42);
    expect(() => expect(encoded).toBeCborEncodedOf(43)).toThrow();
  });

  describe("as asymmetric matcher", () => {
    it("works inside toEqual", () => {
      const obj = { name: "test", data: encode(123) };
      expect(obj).toEqual({
        name: "test",
        data: expect.toBeCborEncodedOf(123),
      });
    });

    it("works in arrays", () => {
      const arr = [encode("first"), encode("second")];
      expect(arr).toEqual([
        expect.toBeCborEncodedOf("first"),
        expect.toBeCborEncodedOf("second"),
      ]);
    });
  });
});
