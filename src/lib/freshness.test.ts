import { test } from "node:test";
import assert from "node:assert/strict";
import { daysLeft, freshnessLabel } from "./freshness.ts";

// Локальный конструктор Date(y, m, d) вместо ISO-строк с "Z" — иначе тест
// ломается от таймзоны машины, на которой запускается.
const NOW = new Date(2026, 6, 30, 12, 0, 0);

test("overdue item", () => {
  const useBy = new Date(2026, 6, 28, 9, 0, 0).toISOString();
  assert.equal(daysLeft(useBy, NOW), -2);
  assert.equal(freshnessLabel(useBy, NOW).tone, "overdue");
  assert.equal(freshnessLabel(useBy, NOW).text, "Overdue by 2d");
});

test("due today", () => {
  const useBy = new Date(2026, 6, 30, 20, 0, 0).toISOString();
  assert.equal(daysLeft(useBy, NOW), 0);
  assert.equal(freshnessLabel(useBy, NOW).tone, "today");
});

test("due tomorrow is soon", () => {
  const useBy = new Date(2026, 6, 31, 1, 0, 0).toISOString();
  assert.equal(freshnessLabel(useBy, NOW).tone, "soon");
  assert.equal(freshnessLabel(useBy, NOW).text, "Use by tomorrow");
});

test("due in three days is soon", () => {
  const useBy = new Date(2026, 7, 2, 1, 0, 0).toISOString();
  assert.equal(freshnessLabel(useBy, NOW).tone, "soon");
});

test("due in a week is fine", () => {
  const useBy = new Date(2026, 7, 6, 1, 0, 0).toISOString();
  assert.equal(freshnessLabel(useBy, NOW).tone, "fine");
  assert.equal(freshnessLabel(useBy, NOW).text, "Good for 7d");
});
