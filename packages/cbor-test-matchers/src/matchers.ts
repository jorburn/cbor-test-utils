import { decode, encode } from "cbor2";

interface MatcherContext {
  isNot: boolean;
  equals(a: unknown, b: unknown): boolean;
  utils: {
    matcherHint(matcherName: string): string;
    diff(expected: unknown, received: unknown): string | undefined;
    printExpected(value: unknown): string;
    printReceived(value: unknown): string;
  };
}

interface MatcherResult {
  message(): string;
  pass: boolean;
}

export function toBeCbor(
  this: MatcherContext,
  received: Uint8Array,
): MatcherResult {
  const { isNot } = this;
  let error: unknown = null;
  try {
    decode(received);
  } catch (e) {
    error = e;
  }
  let message = `Uint8Array is ${isNot ? "not valid" : "valid"} cbor.`;
  if (error instanceof Error) {
    message += ` Error: ${error.message}`;
  }
  return {
    pass: error === null,
    message: () => message,
  };
}

export function toCborDecodeTo(
  this: MatcherContext,
  received: Uint8Array,
  expected: unknown,
): MatcherResult {
  const { equals, utils } = this;
  let decoded: unknown;
  try {
    decoded = decode(received);
  } catch (e) {
    const errorMsg = e instanceof Error ? e.message : String(e);
    return {
      pass: false,
      message: () =>
        utils.matcherHint("toCborDecodeTo") +
        "\n\n" +
        `Unable to decode CBOR: ${errorMsg}`,
    };
  }

  const pass = equals(decoded, expected);
  const diffString = utils.diff(expected, decoded);

  return {
    pass,
    message: () =>
      utils.matcherHint("toCborDecodeTo") +
      "\n\n" +
      (diffString && diffString.includes("- Expect")
        ? `Difference:\n\n${diffString}`
        : `Expected: ${utils.printExpected(expected)}\n` +
          `Received: ${utils.printReceived(decoded)}`),
  };
}

export function toBeCborEncodedOf(
  this: MatcherContext,
  received: Uint8Array,
  expected: unknown,
): MatcherResult {
  const { equals, utils } = this;
  const encoded = encode(expected);
  const pass = equals(received, encoded);
  const diffString = utils.diff(encoded, received);
  return {
    pass,
    message: () =>
      utils.matcherHint("toBeCborEncodedOf") +
      "\n\n" +
      (diffString && diffString.includes("- Expect")
        ? `Difference:\n\n${diffString}`
        : `Expected: ${utils.printExpected(encoded)}\n` +
          `Received: ${utils.printReceived(received)}`),
  };
}

export interface CborMatchers<R = unknown> {
  toBeCbor(): R;
  toCborDecodeTo(expected: unknown): R;
  toBeCborEncodedOf(expected: unknown): R;
}
