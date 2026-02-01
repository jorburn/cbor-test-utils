import { expect } from "vitest";
import * as matchers from "cbor-test-matchers";
import { type CborMatchers } from "cbor-test-matchers";

expect.extend(matchers);

declare module "vitest" {
  export interface Assertion extends CborMatchers {}
  export interface AsymmetricMatchersContaining extends CborMatchers {}
}
