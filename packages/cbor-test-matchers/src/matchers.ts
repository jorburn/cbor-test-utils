import { decode, decodeSequence } from "cbor2";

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
  expected?: unknown,
): MatcherResult {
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
  const pass = equals(decoded, expected);
  const diffString = utils.diff(expected, decoded);
  return {
    pass,
    message: () =>
      utils.matcherHint("toBeCbor") +
      "\n\n" +
      (diffString && diffString.includes("- Expect")
        ? `Difference:\n\n${diffString}`
        : `Expected: ${utils.printExpected(expected)}\n` +
          `Received: ${utils.printReceived(decoded)}`),
  };
}

export interface CborMatchers<R = unknown> {
  toBeCbor(expected?: unknown): R;
}
