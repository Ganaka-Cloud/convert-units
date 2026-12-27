"use strict";
// Moment-per-length (2.15.0): every unit against its exact definition, both ways, and through the
// metric/imperial anchor.
var convert = require("../lib"),
  assert = require("assert"),
  tests = {};

// Exact definition: 1 lbf = 4.4482216152605 N. The lengths cancel, so lbf*ft/ft and lbf*in/in are 1 lbf.
var LBF = 4.4482216152605;

function close(expected, actual, msg) {
  assert.ok(Math.abs(actual - expected) / Math.abs(expected) < 1e-12, msg + ": expected " + expected + ", got " + actual);
}

// Each unit's size in N*m/m.
var UNITS = {
  "N*m/m": 1,
  "kN*m/m": 1e3,
  "N*mm/mm": 1,
  "lbf*ft/ft": LBF,
  "lbf*in/in": LBF,
  "kip*ft/ft": 1e3 * LBF,
};

Object.keys(UNITS).forEach(function (u) {
  tests["1 " + u + " in N*m/m"] = function () {
    close(UNITS[u], convert(1).from(u).to("N*m/m"), u + " -> N*m/m");
  };
  tests["1 N*m/m in " + u] = function () {
    close(1 / UNITS[u], convert(1).from("N*m/m").to(u), "N*m/m -> " + u);
  };
  tests[u + " describes as Moment-per-length"] = function () {
    assert.strictEqual(convert().describe(u).measure, "Moment-per-length");
  };
});

tests["lists its units"] = function () {
  assert.deepStrictEqual(convert().possibilities("Moment-per-length").sort(), Object.keys(UNITS).sort());
};

// Values engineers quote, checked across systems.
tests["a plate moment of 12.5 kN*m/m is 12500 N*m/m"] = function () {
  close(12500, convert(12.5).from("kN*m/m").to("N*m/m"), "kN*m/m -> N*m/m");
};
tests["10 kip*ft/ft is 44.48 kN*m/m"] = function () {
  close(10 * LBF, convert(10).from("kip*ft/ft").to("kN*m/m"), "kip*ft/ft -> kN*m/m");
};
tests["1 lbf*in/in is 1 lbf*ft/ft"] = function () {
  close(1, convert(1).from("lbf*in/in").to("lbf*ft/ft"), "lbf*in/in -> lbf*ft/ft");
};
tests["a moment per length does not convert into Force, Moment or Torque"] = function () {
  assert.throws(function () {
    convert(1).from("N*m/m").to("N");
  });
  assert.throws(function () {
    convert(1).from("kN*m/m").to("kNm");
  });
  assert.throws(function () {
    convert(1).from("lbf*ft/ft").to("lbf*ft");
  });
};

module.exports = tests;
