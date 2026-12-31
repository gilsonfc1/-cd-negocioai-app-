import test from "node:test";
import assert from "node:assert/strict";
import { parseBRLAmount, isUuid } from "./money.mjs";

test("parseBRLAmount aceita formatos BR e compatível", () => {
  assert.equal(parseBRLAmount("1.234,56"), 1234.56);
  assert.equal(parseBRLAmount("1.234"), 1234);
  assert.equal(parseBRLAmount("1234.56"), 1234.56);
  assert.equal(parseBRLAmount("R$ 89,90"), 89.9);
  assert.equal(parseBRLAmount("125,5"), 125.5);
  assert.equal(parseBRLAmount("125"), 125);
});

test("parseBRLAmount rejeita ambíguos/inseguros", () => {
  for (const value of ["", "0", "0,00", "-5", "12,345", "1e3", "0x10", "abc", "1,2,3", "1.23.4,56"]) {
    assert.equal(parseBRLAmount(value), null, value);
  }
});

test("isUuid", () => {
  assert.equal(isUuid("123e4567-e89b-12d3-a456-426614174000"), true);
  assert.equal(isUuid("cliente-1"), false);
});
