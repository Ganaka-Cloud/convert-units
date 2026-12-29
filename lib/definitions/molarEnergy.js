"use strict";
// Molar energy, such as an activation energy: energy per amount of substance, SI base J/mol.
var metric;

metric = {
  "J/mol": {
    name: { singular: "Joule per mole", plural: "Joules per mole" },
    to_anchor: 1,
  },
  "kJ/mol": {
    name: { singular: "Kilojoule per mole", plural: "Kilojoules per mole" },
    to_anchor: 1000,
  },
};

module.exports = {
  metric: metric,
  _anchors: {
    metric: {
      unit: "J/mol",
      ratio: 1,
    },
  },
};
