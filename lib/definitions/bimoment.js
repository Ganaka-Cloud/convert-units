"use strict";
var C = require("../constants");
// The bimoment of a member with restrained warping: force x length squared, SI base N*m2.
var metric, imperial;

metric = {
  "N*m2": {
    name: { singular: "Newton square meter", plural: "Newtons square meter" },
    to_anchor: 1,
  },
  "N*mm2": {
    name: { singular: "Newton square millimeter", plural: "Newtons square millimeter" },
    to_anchor: 1e-6,
  },
  "kN*cm2": {
    name: { singular: "Kilonewton square centimeter", plural: "Kilonewtons square centimeter" },
    to_anchor: 0.1,
  },
  "kN*m2": {
    name: { singular: "Kilonewton square meter", plural: "Kilonewtons square meter" },
    to_anchor: 1000,
  },
  "MN*m2": {
    name: { singular: "Meganewton square meter", plural: "Meganewtons square meter" },
    to_anchor: 1000000,
  },
};

imperial = {
  "lbf*in2": {
    name: { singular: "Pound-force square inch", plural: "Pounds-force square inch" },
    to_anchor: 1,
  },
  "lbf*ft2": {
    name: { singular: "Pound-force square foot", plural: "Pounds-force square foot" },
    to_anchor: 144,
  },
  "kip*in2": {
    name: { singular: "Kip square inch", plural: "Kips square inch" },
    to_anchor: 1000,
  },
  "kip*ft2": {
    name: { singular: "Kip square foot", plural: "Kips square foot" },
    to_anchor: 144000,
  },
};

module.exports = {
  metric: metric,
  imperial: imperial,
  _anchors: {
    metric: {
      unit: "N*m2",
      ratio: 1 / (C.LBF * C.IN * C.IN),
    },
    imperial: {
      unit: "lbf*in2",
      ratio: C.LBF * C.IN * C.IN,
    },
  },
};
