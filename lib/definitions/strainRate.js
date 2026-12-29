"use strict";
// Strain rate, such as a creep rate: strain per unit time, SI base 1/s. Kept apart from Frequency, whose units count turns or cycles.
var metric;

metric = {
  "1/s": {
    name: { singular: "Per second", plural: "Per second" },
    to_anchor: 1,
  },
  "1/min": {
    name: { singular: "Per minute", plural: "Per minute" },
    to_anchor: 1 / 60,
  },
  "1/h": {
    name: { singular: "Per hour", plural: "Per hour" },
    to_anchor: 1 / 3600,
  },
};

module.exports = {
  metric: metric,
  _anchors: {
    metric: {
      unit: "1/s",
      ratio: 1,
    },
  },
};
