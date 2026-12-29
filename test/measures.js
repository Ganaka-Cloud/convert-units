var convert = require('../lib')
  , assert = require('assert')
  , tests = {};

tests['measures'] = function () {
  var actual = convert().measures()
    , expected = [ 'Length', 'Acceleration', 'Area-moment', 'Area', 'Force', 'Mass', 'Moment', 'Mass-moment', 'Section-modulus', 'Thermal-expansion', 'Thermal-conductivity', 'Specific-heat-capacity', 'Stefan-Boltzmann', 'Stress-Intensity-Factor', 'J-integral', 'Crack-growth-rate-CorrParam', 'Percent', 'Density', 'Boltzmann', 'Volume', 'Each', 'Temperature', 'LinearCTE', 'Time', 'Digital', 'PartsPer', 'Speed', 'Pace', 'Pressure', 'Current', 'Voltage', 'Power', 'ReactivePower', 'ApparentPower', 'Energy', 'ReactiveEnergy', 'VolumeFlowRate', 'Illuminance', 'Frequency', 'Angle', 'Currency', 'Charge', 'Viscosity', 'Kinematic-viscosity', 'Torque', 'Surface-tension', 'Radiation-dose', 'Radiation-activity', 'Magnetic-flux', 'Magnetic-flux-density', 'Magnetic-field-strength', 'Luminance', 'Solid-angle', 'Electric-field', 'Substance-flow', 'Logarithmic-power', 'Logarithmic-ratio', 'Resistance', 'Conductance', 'Capacitance', 'Inductance', 'Luminous-flux', 'Luminous-intensity', 'Amount-of-substance', 'Catalytic-activity', 'Action', 'Molar-heat', 'Magnetic-moment', 'Wavenumber', 'Permittivity', 'Permeability', 'Force-per-charge2', 'Spectral-power', 'Temperature-length', 'LineLoad', 'BodyForce', 'HeatFlux', 'FilmCoeff', 'HeatGen', 'MassFlow', 'CurrentDensity', 'ChargeDensity', 'SurfCharge', 'Temperature-gradient', 'Electrical-conductivity', 'Compressibility', 'Piezo-coefficient', 'Stiffness', 'Rotational-stiffness', 'Temperature-difference', 'Resistance-per-length', 'Linear-density', 'Root-pressure', 'Linear-power', 'Moment-per-length', 'Warping-constant', 'Bimoment', 'Twist-rate', 'Damping-coefficient', 'Rotational-damping', 'Angular-velocity', 'Strain-rate', 'Molar-energy', 'Specific-energy' ];
  assert.deepEqual(actual, expected);
};

module.exports = tests;
