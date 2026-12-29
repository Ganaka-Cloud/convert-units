"use strict";
var C = require("../constants");
// Viscous damping of a dashpot: force per unit speed, SI base N*s/m.
var metric, imperial;

metric = {
  "N*s/m": {
    name: { singular: "Newton second per meter", plural: "Newton seconds per meter" },
    to_anchor: 1,
  },
  "N*s/mm": {
    name: { singular: "Newton second per millimeter", plural: "Newton seconds per millimeter" },
    to_anchor: 1000,
  },
  "kN*s/m": {
    name: { singular: "Kilonewton second per meter", plural: "Kilonewton seconds per meter" },
    to_anchor: 1000,
  },
  "MN*s/m": {
    name: { singular: "Meganewton second per meter", plural: "Meganewton seconds per meter" },
    to_anchor: 1000000,
  },
};

imperial = {
  "lbf*s/in": {
    name: { singular: "Pound-force second per inch", plural: "Pound-force seconds per inch" },
    to_anchor: 1,
  },
  "lbf*s/ft": {
    name: { singular: "Pound-force second per foot", plural: "Pound-force seconds per foot" },
    to_anchor: 1 / 12,
  },
  "kip*s/in": {
    name: { singular: "Kip second per inch", plural: "Kip seconds per inch" },
    to_anchor: 1000,
  },
  "kip*s/ft": {
    name: { singular: "Kip second per foot", plural: "Kip seconds per foot" },
    to_anchor: 1000 / 12,
  },
};

module.exports = {
  metric: metric,
  imperial: imperial,
  _anchors: {
    metric: {
      unit: "N*s/m",
      ratio: 1 / (C.LBF / C.IN),
    },
    imperial: {
      unit: "lbf*s/in",
      ratio: C.LBF / C.IN,
    },
  },
};
