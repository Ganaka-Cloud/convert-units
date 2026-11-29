"use strict";
// Moment-per-length (2.16.0): every unit against its exact definition, both ways, and through
// the metric/imperial anchor.
var convert = require("../lib"),
  assert = require("assert"),
  tests = {};

// Exact definitions: 1 lb = 0.45359237 kg, g = 9.80665 m/s2, so 1 lbf = 4.4482216152605 N.
var LBF = 0.45359237 * 9.80665;

function close(expected, actual, msg) {
  assert.ok(Math.abs(actual - expected) / Math.abs(expected) < 1e-12, msg + ": expected " + expected + ", got " + actual);
}

// Each unit's size in N*m/m.
var UNITS = {
  "N*m/m": 1,
  "N*mm/mm": 1,
  "kN*m/m": 1e3,
  "MN*m/m": 1e6,
  "lbf*in/in": LBF,
  "lbf*ft/ft": LBF,
  "kip*ft/ft": 1e3 * LBF,
};

Object.keys(UNITS).forEach(function (u) {
  tests["Moment-per-length - 1 " + u + " in N*m/m"] = function () {
    close(UNITS[u], convert(1).from(u).to("N*m/m"), u + " -> N*m/m");
  };
  tests["Moment-per-length - 1 N*m/m in " + u] = function () {
    close(1 / UNITS[u], convert(1).from("N*m/m").to(u), "N*m/m -> " + u);
  };
  tests["Moment-per-length - " + u + " describes as Moment-per-length"] = function () {
    assert.strictEqual(convert().describe(u).measure, "Moment-per-length");
  };
});
tests["Moment-per-length - lists its units"] = function () {
  assert.deepStrictEqual(convert().possibilities("Moment-per-length").sort(), Object.keys(UNITS).sort());
};

// Values engineers quote, checked across systems.
tests["a slab moment of 25 kN*m/m is 25 000 N*mm/mm and 5.620 kip*ft/ft"] = function () {
  close(25000, convert(25).from("kN*m/m").to("N*mm/mm"), "kN*m/m -> N*mm/mm");
  close(25 / LBF, convert(25).from("kN*m/m").to("kip*ft/ft"), "kN*m/m -> kip*ft/ft");
};
tests["1 lbf*in/in is 4.4482 N*m/m (NIST SP 811 B.8)"] = function () {
  assert.ok(Math.abs(convert(1).from("lbf*in/in").to("N*m/m") - 4.4482216152605) < 1e-12);
};
tests["Moment-per-length does not convert into Force, Moment or LineLoad"] = function () {
  assert.throws(function () {
    convert(1).from("N*m/m").to("N");
  });
  assert.throws(function () {
    convert(1).from("N*m/m").to("Nm");
  });
  assert.throws(function () {
    convert(1).from("N*m/m").to("N/m");
  });
};

module.exports = tests;
