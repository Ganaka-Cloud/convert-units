"use strict";
// Electrical conductivity: conductance per unit length, SI base S/m.
var metric;

metric = {
  "S/m": {
    name: { singular: "Siemens per meter", plural: "Siemens per meter" },
    to_anchor: 1,
  },
  "S/cm": {
    name: { singular: "Siemens per centimeter", plural: "Siemens per centimeter" },
    to_anchor: 100,
  },
  "mS/cm": {
    name: { singular: "Millisiemens per centimeter", plural: "Millisiemens per centimeter" },
    to_anchor: 0.1,
  },
  "μS/cm": {
    name: { singular: "Microsiemens per centimeter", plural: "Microsiemens per centimeter" },
    to_anchor: 1e-4,
  },
  "mS/m": {
    name: { singular: "Millisiemens per meter", plural: "Millisiemens per meter" },
    to_anchor: 1e-3,
  },
  "kS/m": {
    name: { singular: "Kilosiemens per meter", plural: "Kilosiemens per meter" },
    to_anchor: 1e3,
  },
  "MS/m": {
    name: { singular: "Megasiemens per meter", plural: "Megasiemens per meter" },
    to_anchor: 1e6,
  },
};

module.exports = {
  metric: metric,
  _anchors: {
    metric: { unit: "S/m", ratio: 1 },
  },
};
