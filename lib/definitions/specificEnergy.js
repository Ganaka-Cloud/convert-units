"use strict";
var C = require("../constants");
// Energy per unit mass (the latent heat of melting, a specific enthalpy), SI base J/kg.
var metric, imperial;

metric = {
  "J/kg": {
    name: { singular: "Joule per kilogram", plural: "Joules per kilogram" },
    to_anchor: 1,
  },
  "kJ/kg": {
    name: { singular: "Kilojoule per kilogram", plural: "Kilojoules per kilogram" },
    to_anchor: 1000,
  },
};

imperial = {
  "Btu/lb": {
    name: { singular: "British thermal unit per pound", plural: "British thermal units per pound" },
    to_anchor: 1,
  },
};

module.exports = {
  metric: metric,
  imperial: imperial,
  _anchors: {
    metric: {
      unit: "J/kg",
      ratio: 1 / (C.BTU_IT / C.LB),
    },
    imperial: {
      unit: "Btu/lb",
      ratio: C.BTU_IT / C.LB,
    },
  },
};
