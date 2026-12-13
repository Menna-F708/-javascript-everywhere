import { describe, expect, it } from "vitest";
import countBy from "./countBy";

describe("countBy", () => {
  it("counts items by the key you return", () => {
    const result = countBy(["apple", "avocado", "banana"], (word) => word[0]);

    expect(result).toEqual({ a: 2, b: 1 });
  });

  it("returns an empty object for an empty list", () => {
    expect(countBy([], () => "x")).toEqual({});
  });
});
