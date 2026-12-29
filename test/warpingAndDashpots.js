"use strict";
// The measures of 2.18.0 (Warping-constant, Bimoment, Twist-rate, Damping-coefficient,
// Rotational-damping, Angular-velocity, Strain-rate, Molar-energy): every unit against its exact definition, both ways.
var convert = require("../lib"),
  assert = require("assert"),
  tests = {};

// Exact definitions: 1 in = 0.0254 m, 1 lb = 0.45359237 kg, g = 9.80665 m/s2.
var LBF = 0.45359237 * 9.80665,
  IN = 0.0254,
  FT = 0.3048,
  DEG = Math.PI / 180;

function close(expected, actual, msg) {
  assert.ok(Math.abs(actual - expected) / Math.abs(expected) < 1e-12, msg + ": expected " + expected + ", got " + actual);
}

// Each unit's size in its measure's SI base, the first of the list.
var MEASURES = {
  "Warping-constant": { m6: 1, cm6: 1e-12, mm6: 1e-18, in6: Math.pow(IN, 6), ft6: Math.pow(FT, 6) },
  Bimoment: {
    "N*m2": 1, "N*mm2": 1e-6, "kN*cm2": 0.1, "kN*m2": 1e3, "MN*m2": 1e6,
    "lbf*in2": LBF * IN * IN, "lbf*ft2": LBF * FT * FT, "kip*in2": 1e3 * LBF * IN * IN, "kip*ft2": 1e3 * LBF * FT * FT,
  },
  "Twist-rate": { "rad/m": 1, "rad/mm": 1e3, "deg/m": DEG, "rad/in": 1 / IN, "rad/ft": 1 / FT, "deg/in": DEG / IN, "deg/ft": DEG / FT },
  "Damping-coefficient": {
    "N*s/m": 1, "N*s/mm": 1e3, "kN*s/m": 1e3, "MN*s/m": 1e6,
    "lbf*s/in": LBF / IN, "lbf*s/ft": LBF / FT, "kip*s/in": (1e3 * LBF) / IN, "kip*s/ft": (1e3 * LBF) / FT,
  },
  "Rotational-damping": {
    "N*m*s/rad": 1, "kN*m*s/rad": 1e3, "MN*m*s/rad": 1e6,
    "lbf*in*s/rad": LBF * IN, "lbf*ft*s/rad": LBF * FT, "kip*in*s/rad": 1e3 * LBF * IN, "kip*ft*s/rad": 1e3 * LBF * FT,
  },
  "Angular-velocity": { radps: 1, degps: DEG, "rev/min": (2 * Math.PI) / 60 },
  "Strain-rate": { "1/s": 1, "1/min": 1 / 60, "1/h": 1 / 3600 },
  "Molar-energy": { "J/mol": 1, "kJ/mol": 1e3 },
};

Object.keys(MEASURES).forEach(function (measure) {
  var units = MEASURES[measure],
    base = Object.keys(units)[0];
  Object.keys(units).forEach(function (u) {
    tests[measure + " - 1 " + u + " in " + base + ", and back"] = function () {
      close(units[u], convert(1).from(u).to(base), u + " -> " + base);
      close(1 / units[u], convert(1).from(base).to(u), base + " -> " + u);
    };
    tests[measure + " - " + u + " belongs to it alone"] = function () {
      assert.strictEqual(convert().describe(u).measure, measure);
    };
  });
  tests[measure + " - lists its units"] = function () {
    assert.deepStrictEqual(convert().possibilities(measure).sort(), Object.keys(units).sort());
  };
});

tests["rad/s, deg/s and rpm stay units of Frequency"] = function () {
  ["rad/s", "deg/s", "rpm"].forEach(function (u) {
    assert.strictEqual(convert().describe(u).measure, "Frequency", u);
  });
  close(1, convert(2 * Math.PI).from("rad/s").to("Hz"), "rad/s -> Hz");
};

module.exports = tests;
