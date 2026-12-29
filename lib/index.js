"use strict";

const keys = require("lodash.keys");
const each = require("lodash.foreach");

const measures = {
  Length: require("./definitions/length"),
  Acceleration: require("./definitions/acceleration"),
  "Area-moment": require("./definitions/area-moment"),
  Area: require("./definitions/area"),
  Force: require("./definitions/force"),
  Mass: require("./definitions/mass"),
  Moment: require("./definitions/moment"),
  "Mass-moment": require("./definitions/mass-moment"),
  "Section-modulus": require("./definitions/section-modulus"),
  "Thermal-expansion": require("./definitions/thermal-expansion"),
  "Thermal-conductivity": require("./definitions/thermal-conductivity"),
  "Specific-heat-capacity": require("./definitions/specific-heat-capacity"),
  "Stefan-Boltzmann": require("./definitions/Stefan-Boltzmann"),
  "Stress-Intensity-Factor": require("./definitions/stress-intensity-factor"),
  "J-integral": require("./definitions/J-integral"),
  "Crack-growth-rate-CorrParam": require("./definitions/crack-growth-rate-CorrParam"),
  Percent: require("./definitions/percentage"),
  Density: require("./definitions/density"),
  Boltzmann: require("./definitions/Boltzmann"),
  Volume: require("./definitions/volume"),
  Each: require("./definitions/each"),
  Temperature: require("./definitions/temperature"),
  LinearCTE: require("./definitions/linearCTE"),
  Time: require("./definitions/time"),
  Digital: require("./definitions/digital"),
  PartsPer: require("./definitions/partsPer"),
  Speed: require("./definitions/speed"),
  Pace: require("./definitions/pace"),
  Pressure: require("./definitions/pressure"),
  Current: require("./definitions/current"),
  Voltage: require("./definitions/voltage"),
  Power: require("./definitions/power"),
  ReactivePower: require("./definitions/reactivePower"),
  ApparentPower: require("./definitions/apparentPower"),
  Energy: require("./definitions/energy"),
  ReactiveEnergy: require("./definitions/reactiveEnergy"),
  VolumeFlowRate: require("./definitions/volumeFlowRate"),
  Illuminance: require("./definitions/illuminance"),
  Frequency: require("./definitions/frequency"),
  Angle: require("./definitions/angle"),
  Currency: require("./definitions/currency"),
  Charge: require("./definitions/charge"),
  Viscosity: require("./definitions/viscosity"),
  "Kinematic-viscosity": require("./definitions/kinematic-viscosity"),
  Torque: require("./definitions/torque"),
  "Surface-tension": require("./definitions/surface-tension"),
  "Radiation-dose": require("./definitions/radiation-dose"),
  "Radiation-activity": require("./definitions/radiation-activity"),
  "Magnetic-flux": require("./definitions/magnetic-flux"),
  "Magnetic-flux-density": require("./definitions/magnetic-flux-density"),
  "Magnetic-field-strength": require("./definitions/magnetic-field-strength"),
  Luminance: require("./definitions/luminance"),
  "Solid-angle": require("./definitions/solid-angle"),
  "Electric-field": require("./definitions/electric-field"),
  "Substance-flow": require("./definitions/substance-flow"),
  "Logarithmic-power": require("./definitions/logarithmic-power"),
  "Logarithmic-ratio": require("./definitions/logarithmic-ratio"),
  Resistance: require("./definitions/resistance"),
  Conductance: require("./definitions/conductance"),
  Capacitance: require("./definitions/capacitance"),
  Inductance: require("./definitions/inductance"),
  "Luminous-flux": require("./definitions/luminous-flux"),
  "Luminous-intensity": require("./definitions/luminous-intensity"),
  "Amount-of-substance": require("./definitions/amount-of-substance"),
  "Catalytic-activity": require("./definitions/catalytic-activity"),
  Action: require("./definitions/action"),
  "Molar-heat": require("./definitions/molar-heat"),
  "Magnetic-moment": require("./definitions/magnetic-moment"),
  Wavenumber: require("./definitions/wavenumber"),
  Permittivity: require("./definitions/permittivity"),
  Permeability: require("./definitions/permeability"),
  "Force-per-charge2": require("./definitions/force-per-charge2"),
  "Spectral-power": require("./definitions/spectral-power"),
  "Temperature-length": require("./definitions/temperature-length"),
  LineLoad: require("./definitions/lineLoad"),
  BodyForce: require("./definitions/bodyForce"),
  HeatFlux: require("./definitions/heatFlux"),
  FilmCoeff: require("./definitions/filmCoeff"),
  HeatGen: require("./definitions/heatGen"),
  MassFlow: require("./definitions/massFlow"),
  CurrentDensity: require("./definitions/currentDensity"),
  ChargeDensity: require("./definitions/chargeDensity"),
  SurfCharge: require("./definitions/surfCharge"),
  "Temperature-gradient": require("./definitions/temperatureGradient"),
  "Electrical-conductivity": require("./definitions/electricalConductivity"),
  Compressibility: require("./definitions/compressibility"),
  "Piezo-coefficient": require("./definitions/piezoCoefficient"),
  Stiffness: require("./definitions/stiffness"),
  "Rotational-stiffness": require("./definitions/rotationalStiffness"),
  "Temperature-difference": require("./definitions/temperatureDifference"),
  "Resistance-per-length": require("./definitions/resistancePerLength"),
  "Linear-density": require("./definitions/linearDensity"),
  "Root-pressure": require("./definitions/rootPressure"),
  "Linear-power": require("./definitions/linearPower"),
  "Moment-per-length": require("./definitions/momentPerLength"),
  "Warping-constant": require("./definitions/warpingConstant"),
  Bimoment: require("./definitions/bimoment"),
  "Twist-rate": require("./definitions/twistRate"),
  "Damping-coefficient": require("./definitions/dampingCoefficient"),
  "Rotational-damping": require("./definitions/rotationalDamping"),
  "Angular-velocity": require("./definitions/angularVelocity"),
  "Strain-rate": require("./definitions/strainRate"),
  "Molar-energy": require("./definitions/molarEnergy"),
  "Specific-energy": require("./definitions/specificEnergy"),
};

class Converter {
  constructor(numerator, denominator) {
    if (denominator) this.val = numerator / denominator;
    else this.val = numerator;
    this.origin = null;
    this.destination = null;
  }

  /**
   * Lets the converter know the source unit abbreviation
   */
  from(from, measure) {
    if (this.destination) throw new Error(".from must be called before .to");

    this.origin = this.getUnit(from, measure);

    if (!this.origin) {
      this.throwUnsupportedUnitError(from, measure);
    }

    return this;
  }

  /**
   * Converts the unit and returns the value
   */
  to(to, measure) {
    if (!this.origin) throw new Error(".to must be called after .from");

    // A unit shared by several measures resolves inside the origin's measure: converting
    // out of it is the only thing .to can mean, so this is not a guess.
    this.destination = this.getUnit(to, measure || this.origin.measure, !measure);

    let result;

    if (!this.destination) {
      this.throwUnsupportedUnitError(to, measure);
    }

    // Don't change the value if origin and destination are the same
    if (
      this.origin.abbr === this.destination.abbr &&
      this.origin.measure === this.destination.measure
    ) {
      return this.val;
    }

    // You can't go from liquid to mass, for example
    if (this.destination.measure !== this.origin.measure) {
      throw new Error(
        "Cannot convert incompatible measures of " +
          this.destination.measure +
          " and " +
          this.origin.measure
      );
    }

    /**
     * Convert from the source value to its anchor inside the system
     */
    result = this.val * this.origin.unit.to_anchor;

    /**
     * For some changes it's a simple shift (C to K)
     * So we'll add it when convering into the unit (later)
     * and subtract it when converting from the unit
     */
    if (this.origin.unit.anchor_shift) {
      result -= this.origin.unit.anchor_shift;
    }

    /**
     * Convert from one system to another through the anchor ratio. Some conversions
     * aren't ratio based or require more than a simple shift. We can provide a custom
     * transform here to provide the direct result
     */
    if (this.origin.system !== this.destination.system) {
      const transform =
        measures[this.origin.measure]._anchors[this.origin.system].transform;
      if (typeof transform === "function") {
        result = transform(result);
      } else {
        result *= measures[this.origin.measure]._anchors[this.origin.system].ratio;
      }
    }

    /**
     * This shift has to be done after the system conversion business
     */
    if (this.destination.unit.anchor_shift) {
      result += this.destination.unit.anchor_shift;
    }

    /**
     * Convert to another unit inside the destination system
     */
    return result / this.destination.unit.to_anchor;
  }

  /**
   * Converts the unit to the best available unit.
   */
  toBest(options) {
    if (!this.origin) throw new Error(".toBest must be called after .from");

    const normalizedOptions = Object.assign(
      {
        exclude: [],
        cutOffNumber: 1,
      },
      options
    );

    let best;
    // Looks through every possibility for the 'best' available unit.
    each(this.possibilities(), (possibility) => {
      const unit = this.describe(possibility, this.origin.measure);
      const isIncluded = normalizedOptions.exclude.indexOf(possibility) === -1;

      if (isIncluded && unit.system === this.origin.system) {
        const result = this.to(possibility);
        if (!best || (result >= normalizedOptions.cutOffNumber && result < best.val)) {
          best = {
            val: result,
            unit: possibility,
            singular: unit.singular,
            plural: unit.plural,
          };
        }
      }
    });

    return best;
  }

  /**
   * Finds the unit. Units are identified by (measure, abbr); a few abbreviations are shared
   * by several measures (see test/sharedAbbreviations.js). Without a measure, a shared
   * abbreviation throws rather than guessing. `fallback` lets .to() fall back to a unique
   * match in another measure, so the usual "incompatible measures" error is kept.
   */
  getUnit(abbr, measure, fallback) {
    if (!Converter._unitCache) {
      const byKey = {};
      const byAbbr = {};
      each(measures, (systems, measureName) => {
        each(systems, (units, system) => {
          if (system === "_anchors") return false;

          each(units, (unit, unitAbbr) => {
            const entry = {
              abbr: unitAbbr,
              measure: measureName,
              system: system,
              unit: unit,
            };
            byKey[measureName + "\u0000" + unitAbbr] = entry;
            (byAbbr[unitAbbr] = byAbbr[unitAbbr] || []).push(entry);
          });
        });
      });
      Converter._unitCache = { byKey: byKey, byAbbr: byAbbr };
    }

    const cache = Converter._unitCache;
    const candidates = cache.byAbbr[abbr] || [];

    if (measure) {
      if (!measures[measure]) {
        throw new Error(
          "Unsupported measure " + measure + ", use one of: " + keys(measures).join(", ")
        );
      }
      const found = cache.byKey[measure + "\u0000" + abbr] || null;
      if (found || !fallback) return found;
    }

    if (candidates.length > 1) {
      throw new Error(
        "Ambiguous unit " +
          abbr +
          ": it belongs to the measures " +
          candidates.map((c) => c.measure).join(", ") +
          ". Pass the measure, e.g. .from('" +
          abbr +
          "', '" +
          candidates[0].measure +
          "')"
      );
    }

    return candidates[0] || null;
  }

  static _describe(resp) {
    return {
      abbr: resp.abbr,
      measure: resp.measure,
      system: resp.system,
      singular: resp.unit.name.singular,
      plural: resp.unit.name.plural,
    };
  }

  /**
   * An alias for getUnit
   */
  describe(abbr, measure) {
    const resp = Converter.prototype.getUnit.call(this, abbr, measure);

    if (!resp) this.throwUnsupportedUnitError(abbr, measure);

    return Converter._describe(resp);
  }

  /**
   * Detailed list of all supported units
   */
  list(measure) {
    let list = [];

    each(measures, (systems, testMeasure) => {
      if (measure && measure !== testMeasure) return;

      each(systems, (units, system) => {
        if (system === "_anchors") return false;

        each(units, (unit, abbr) => {
          list = list.concat(
            Converter._describe({
              abbr: abbr,
              measure: testMeasure,
              system: system,
              unit: unit,
            })
          );
        });
      });
    });

    return list;
  }

  throwUnsupportedUnitError(what, measure) {
    let validUnits = [];

    each(measure && measures[measure] ? { [measure]: measures[measure] } : measures, (systems) => {
      each(systems, (units, system) => {
        if (system === "_anchors") return false;

        validUnits = validUnits.concat(keys(units));
      });
    });

    throw new Error(
      "Unsupported unit " +
        what +
        (measure ? " in " + measure : "") +
        ", use one of: " +
        validUnits.join(", ")
    );
  }

  /**
   * Returns the abbreviated measures that the value can be
   * converted to.
   */
  possibilities(measure) {
    let possibilities = [];
    if (!this.origin && !measure) {
      each(keys(measures), (measureKey) => {
        each(measures[measureKey], (units, system) => {
          if (system === "_anchors") return false;

          possibilities = possibilities.concat(keys(units));
        });
      });
    } else {
      const useMeasure = measure || this.origin.measure;
      each(measures[useMeasure], (units, system) => {
        if (system === "_anchors") return false;

        possibilities = possibilities.concat(keys(units));
      });
    }

    return possibilities;
  }

  /**
   * Returns the abbreviated measures that the value can be
   * converted to.
   */
  measures() {
    return keys(measures);
  }
}

Converter._unitCache = null;

const convert = (value) => new Converter(value);

module.exports = convert;
