"use strict";
var C = require("../constants");
// Rotational viscous damping: moment per unit angular speed, SI base N*m*s/rad.
var metric, imperial;

metric = {
  "N*m*s/rad": {
    name: { singular: "Newton-meter second per radian", plural: "Newton-meter seconds per radian" },
    to_anchor: 1,
  },
  "kN*m*s/rad": {
    name: { singular: "Kilonewton-meter second per radian", plural: "Kilonewton-meter seconds per radian" },
    to_anchor: 1000,
  },
  "MN*m*s/rad": {
    name: { singular: "Meganewton-meter second per radian", plural: "Meganewton-meter seconds per radian" },
    to_anchor: 1000000,
  },
};

imperial = {
  "lbf*in*s/rad": {
    name: { singular: "Pound-force inch second per radian", plural: "Pound-force inch seconds per radian" },
    to_anchor: 1,
  },
  "lbf*ft*s/rad": {
    name: { singular: "Pound-force foot second per radian", plural: "Pound-force foot seconds per radian" },
    to_anchor: 12,
  },
  "kip*in*s/rad": {
    name: { singular: "Kip inch second per radian", plural: "Kip inch seconds per radian" },
    to_anchor: 1000,
  },
  "kip*ft*s/rad": {
    name: { singular: "Kip foot second per radian", plural: "Kip foot seconds per radian" },
    to_anchor: 12000,
  },
};

module.exports = {
  metric: metric,
  imperial: imperial,
  _anchors: {
    metric: {
      unit: "N*m*s/rad",
      ratio: 1 / (C.LBF * C.IN),
    },
    imperial: {
      unit: "lbf*in*s/rad",
      ratio: C.LBF * C.IN,
    },
  },
};
