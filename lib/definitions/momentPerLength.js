"use strict";
var force = require("./force");
var length = require("./length");
// Moment per unit length: a plate or shell's bending or twisting moment resultant
// (Mx, My, Mxy), or a line moment along an edge. SI base N*m/m.
// The length cancels dimensionally, so the unit has the dimension of a force, but it is a
// measure of its own (as Torque and Moment are kept apart from Energy) so that a moment
// resultant is never shown or converted as a force; N*m/m does not convert into N.
// Spelt as Torque and Rotational-stiffness spell a force times a length (N*m, N*m/rad).
// Every factor is the library's own: (force unit x lever length) / per length, each read from
// force.js and length.js within one system, and the metric/imperial ratio is Force's (1 lbf).
var metric, imperial;

function per(sys, f, lever, perLength) {
  return (force[sys][f].to_anchor * length[sys][lever].to_anchor) / length[sys][perLength].to_anchor;
}

metric = {
  "N*m/m": {
    name: { singular: "Newton-meter per meter", plural: "Newton-meters per meter" },
    to_anchor: per("metric", "N", "m", "m"),
  },
  "N*mm/mm": {
    name: { singular: "Newton-millimeter per millimeter", plural: "Newton-millimeters per millimeter" },
    to_anchor: per("metric", "N", "mm", "mm"),
  },
  "kN*m/m": {
    name: { singular: "Kilonewton-meter per meter", plural: "Kilonewton-meters per meter" },
    to_anchor: per("metric", "kN", "m", "m"),
  },
  "MN*m/m": {
    name: { singular: "Meganewton-meter per meter", plural: "Meganewton-meters per meter" },
    to_anchor: per("metric", "MN", "m", "m"),
  },
};

imperial = {
  "lbf*in/in": {
    name: { singular: "Pound-force inch per inch", plural: "Pound-force inches per inch" },
    to_anchor: per("imperial", "lbf", "in", "in"),
  },
  "lbf*ft/ft": {
    name: { singular: "Pound-force foot per foot", plural: "Pound-force feet per foot" },
    to_anchor: per("imperial", "lbf", "ft", "ft"),
  },
  "kip*in/in": {
    name: { singular: "Kip inch per inch", plural: "Kip inches per inch" },
    to_anchor: per("imperial", "kipf", "in", "in"),
  },
  "kip*ft/ft": {
    name: { singular: "Kip foot per foot", plural: "Kip feet per foot" },
    to_anchor: per("imperial", "kipf", "ft", "ft"),
  },
};

module.exports = {
  metric: metric,
  imperial: imperial,
  // N*m/m and lbf*in/in are each their system's force anchor (N, lbf), so the ratio is Force's.
  _anchors: {
    metric: { unit: "N*m/m", ratio: force._anchors.metric.ratio },
    imperial: { unit: "lbf*in/in", ratio: force._anchors.imperial.ratio },
  },
};
