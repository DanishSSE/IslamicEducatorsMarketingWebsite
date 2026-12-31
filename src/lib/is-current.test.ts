import { describe, expect, it } from "vitest";
import { ariaCurrent, isInSection } from "./is-current";

describe("isInSection", () => {
  it("matches Home only on Home", () => {
    expect(isInSection("/", "/")).toBe(true);
    expect(isInSection("/about", "/")).toBe(false);
  });

  it("matches a page and the pages under it", () => {
    expect(isInSection("/online", "/online")).toBe(true);
    expect(isInSection("/online/hifz", "/online")).toBe(true);
  });

  it("does not match a page whose name only starts the same", () => {
    expect(isInSection("/online-help", "/online")).toBe(false);
  });
});

describe("ariaCurrent", () => {
  it("marks the page itself, not the pages above it", () => {
    expect(ariaCurrent("/online", "/online")).toBe("page");
    expect(ariaCurrent("/online/hifz", "/online")).toBeUndefined();
  });
});
