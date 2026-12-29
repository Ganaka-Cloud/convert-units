"use strict";
// Angular velocity, SI base rad/s. Frequency already owns the abbreviations rad/s, deg/s and rpm (its base is Hz, so it
// divides by a turn); sharing them would make every rad/s written without a measure ambiguous. They are spelt radps, degps and rev/min here.
var metric;

metric = {
  radps: {
    name: { singular: "Radian per second", plural: "Radians per second" },
    to_anchor: 1,
  },
  degps: {
    name: { singular: "Degree per second", plural: "Degrees per second" },
    to_anchor: Math.PI / 180,
  },
  "rev/min": {
    name: { singular: "Revolution per minute", plural: "Revolutions per minute" },
    to_anchor: (2 * Math.PI) / 60,
  },
};

module.exports = {
  metric: metric,
  _anchors: {
    metric: {
      unit: "radps",
      ratio: 1,
    },
  },
};
