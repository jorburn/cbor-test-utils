import { decode } from "cbor-x";
import { expect } from "vitest";

type Matcher = Parameters<typeof expect.extend>[0][number];

export const toBeCbor: Matcher = function (
  received: Uint8Array,
  expected?: unknown,
) {
  const { equals, utils, isNot } = this;

  let decoded: unknown;
  try {
    decoded = decode(received);
  } catch (e) {
    let message = `Uint8Array is ${isNot ? "not valid" : "valid"} cbor.`;
    if (e instanceof Error) {
      message += ` Error: ${e.message}`;
    }
    return {
      pass: false,
      message: () => message,
    };
  }

  // If no expected value, just validate that it's valid CBOR
  if (arguments.length < 2) {
    return {
      pass: true,
      message: () => `Uint8Array is ${isNot ? "not valid" : "valid"} cbor.`,
    };
  }

  // With expected value, compare decoded to expected
  return {
    pass: equals(decoded, expected),
    message: () => utils.matcherHint("toBeCbor"),
    expected,
    actual: decoded,
  };
};
