import { test } from "node:test";
import assert from "node:assert/strict";
import { resolvePageNavAction } from "../src/lib/pageNavigation.ts";

const input = { tagName: "INPUT" } as unknown as EventTarget;

test("arrow keys do not navigate while a modal dialog is open", () => {
  assert.equal(resolvePageNavAction("ArrowRight", true, null), null);
  assert.equal(resolvePageNavAction("ArrowLeft", true, null), null);
});

test("arrow keys navigate when the document is focused", () => {
  assert.equal(resolvePageNavAction("ArrowRight", false, null), "next");
  assert.equal(resolvePageNavAction("ArrowLeft", false, null), "prev");
});

test("arrow keys are ignored while an input is focused", () => {
  assert.equal(resolvePageNavAction("ArrowRight", false, input), null);
});

test("non-arrow keys do not navigate", () => {
  assert.equal(resolvePageNavAction("PageDown", false, null), null);
});
