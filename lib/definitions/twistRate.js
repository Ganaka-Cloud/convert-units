"use strict";
var C = require("../constants");
// Rate of twist of a member: angle per unit length, SI base rad/m. Kept apart from Wavenumber (1/m).
var metric, imperial;

metric = {
  "rad/m": {
    name: { singular: "Radian per meter", plural: "Radians per meter" },
    to_anchor: 1,
  },
  "rad/mm": {
    name: { singular: "Radian per millimeter", plural: "Radians per millimeter" },
    to_anchor: 1000,
  },
  "deg/m": {
    name: { singular: "Degree per meter", plural: "Degrees per meter" },
    to_anchor: Math.PI / 180,
  },
};

imperial = {
  "rad/in": {
    name: { singular: "Radian per inch", plural: "Radians per inch" },
    to_anchor: 1,
  },
  "rad/ft": {
    name: { singular: "Radian per foot", plural: "Radians per foot" },
    to_anchor: 1 / 12,
  },
  "deg/in": {
    name: { singular: "Degree per inch", plural: "Degrees per inch" },
    to_anchor: Math.PI / 180,
  },
  "deg/ft": {
    name: { singular: "Degree per foot", plural: "Degrees per foot" },
    to_anchor: Math.PI / 180 / 12,
  },
};

module.exports = {
  metric: metric,
  imperial: imperial,
  _anchors: {
    metric: {
      unit: "rad/m",
      ratio: 1 / (1 / C.IN),
    },
    imperial: {
      unit: "rad/in",
      ratio: 1 / C.IN,
    },
  },
};
