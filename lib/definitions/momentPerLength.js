"use strict";
var C = require("../constants");
// Moment per unit length: a plate's or shell's bending or twisting moment per unit width of section
// (Mx, My, Mxy), or a line moment along an edge. SI base N*m/m.
// 1 lbf*ft/ft = 1 lbf*in/in = 4.4482216152605 N*m/m (the lengths cancel, leaving 1 lbf).
var metric, imperial;

metric = {
  "N*m/m": {
    name: { singular: "Newton-meter per meter", plural: "Newton-meters per meter" },
    to_anchor: 1,
  },
  "kN*m/m": {
    name: { singular: "Kilonewton-meter per meter", plural: "Kilonewton-meters per meter" },
    to_anchor: 1000,
  },
  "N*mm/mm": {
    name: { singular: "Newton-millimeter per millimeter", plural: "Newton-millimeters per millimeter" },
    to_anchor: 1,
  },
};

imperial = {
  "lbf*ft/ft": {
    name: { singular: "Pound-force foot per foot", plural: "Pound-force feet per foot" },
    to_anchor: 1,
  },
  "lbf*in/in": {
    name: { singular: "Pound-force inch per inch", plural: "Pound-force inches per inch" },
    to_anchor: 1,
  },
  "kip*ft/ft": {
    name: { singular: "Kip foot per foot", plural: "Kip feet per foot" },
    to_anchor: 1000,
  },
};

module.exports = {
  metric: metric,
  imperial: imperial,
  _anchors: {
    metric: {
      unit: "N*m/m",
      ratio: 1 / C.LBF,
    },
    imperial: {
      unit: "lbf*ft/ft",
      ratio: C.LBF,
    },
  },
};
