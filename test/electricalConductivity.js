"use strict";
var convert = require("../lib"),
  assert = require("assert"),
  tests = {};

tests["S/m to S/m"] = function () {
  assert.strictEqual(convert(1).from("S/m").to("S/m"), 1);
};

// Each unit's size in S/m: SI prefixes and 1 cm = 0.01 m, exactly.
var UNITS = {
  "S/m": 1,
  "S/cm": 100,
  "mS/cm": 0.1,
  "μS/cm": 1e-4,
  "mS/m": 1e-3,
  "kS/m": 1e3,
  "MS/m": 1e6,
};
function close(expected, actual, msg) {
  assert.ok(Math.abs(actual - expected) / Math.abs(expected) < 1e-12, msg + ": expected " + expected + ", got " + actual);
}
Object.keys(UNITS).forEach(function (u) {
  tests["1 " + u + " in S/m and back"] = function () {
    close(UNITS[u], convert(1).from(u).to("S/m"), u + " -> S/m");
    close(1 / UNITS[u], convert(1).from("S/m").to(u), "S/m -> " + u);
    assert.strictEqual(convert().describe(u).measure, "Electrical-conductivity");
  };
});
tests["Electrical-conductivity lists its units"] = function () {
  assert.deepStrictEqual(convert().possibilities("Electrical-conductivity").sort(), Object.keys(UNITS).sort());
};
tests["annealed copper at 58 MS/m is 580 000 S/cm and sea water at 5 S/m is 50 mS/cm"] = function () {
  close(580000, convert(58).from("MS/m").to("S/cm"), "copper");
  close(50, convert(5).from("S/m").to("mS/cm"), "sea water");
};

module.exports = tests;
