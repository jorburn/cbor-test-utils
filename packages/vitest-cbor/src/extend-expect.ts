import { expect } from "vitest";
import * as matchers from "./matchers";

expect.extend(matchers);

interface CborMatchers<R = unknown> {
  toBeCbor: (expected?: unknown) => R;
}

declare module "vitest" {
  interface Matchers<T = any> extends CborMatchers<T> {}
}
