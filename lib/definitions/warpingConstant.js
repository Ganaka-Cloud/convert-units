"use strict";
var C = require("../constants");
// The warping constant Iw (Cw) of a thin-walled section, SI base m6.
var metric, imperial;

metric = {
  m6: {
    name: { singular: "metre power six", plural: "metre power six" },
    to_anchor: 1,
  },
  cm6: {
    name: { singular: "centimetre power six", plural: "centimetre power six" },
    to_anchor: 1e-12,
  },
  mm6: {
    name: { singular: "millimetre power six", plural: "millimetre power six" },
    to_anchor: 1e-18,
  },
};

imperial = {
  in6: {
    name: { singular: "inch power six", plural: "inch power six" },
    to_anchor: 1,
  },
  ft6: {
    name: { singular: "foot power six", plural: "feet power six" },
    to_anchor: Math.pow(12, 6),
  },
};

module.exports = {
  metric: metric,
  imperial: imperial,
  _anchors: {
    metric: {
      unit: "m6",
      ratio: 1 / (Math.pow(C.IN, 6)),
    },
    imperial: {
      unit: "in6",
      ratio: Math.pow(C.IN, 6),
    },
  },
};
