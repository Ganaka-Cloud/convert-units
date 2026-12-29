var convert = require('../lib')
  , assert = require('assert-diff')
  , tests = {};

assert.options.strict = true;

function getCurrencyCodes() {
  try {
    const defs = require('../lib/definitions/currency');
    return Object.keys(defs.currency);
  } catch (_) {
    return [];
  }
}

tests['l possibilities'] = function () {
  var actual = convert().from('l').possibilities()
    , expected = [ 'mm3', 'cm3', 'ml', 'cl', 'dl', 'l', 'kl', 'm3', 'km3', 'tsp', 'Tbs', 'in3', 'fl-oz', 'cup', 'pnt', 'qt', 'gal', 'ft3', 'yd3', 'gill', 'bbl-oil', 'bbl-beer', 'bu', 'pk', 'fl-oz-UK', 'UK-gal', 'UK-pt', 'UK-gill', 'US-dry-gal', 'US-dry-qt', 'US-dry-pt', 'bdft', 'acre-ft', 'jigger', 'fl-dr' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['kg possibilities'] = function () {
  var actual = convert().from('kg').possibilities()
    , expected = [ 'pg', 'ng', 'μg', 'mg', 'g', 'kg', 'mt', 'u', 'Da', 'ct', 'm_e', 'm_p', 'm_n', 'mP', 'oz', 'lb', 't', 'stone', 'grain', 'slug', 'ozt', 'lbt', 'cwt', 'dr', 'dwt', 'long-ton', 'short-ton' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['m possibilities'] = function () {
  var actual = convert().from('m').possibilities()
    , expected = [ 'pm', 'fm', 'nm', 'μm', 'mm', 'cm', 'm', 'km', 'Mm', 'Å', 'ly', 'AU', 'pc', 'a0', 'lP', 'in', 'yd', 'ft-us', 'ft', 'mi', 'nMi', 'fathom', 'furlong', 'chain', 'league', 'hand', 'rod' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['each possibilities'] = function () {
  var actual = convert().possibilities('Each')
    , expected = [ 'ea', 'dz' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['mass possibilities'] = function () {
  var actual = convert().possibilities('Mass')
    , expected = [ 'pg', 'ng', 'μg', 'mg', 'g', 'kg', 'mt', 'u', 'Da', 'ct', 'm_e', 'm_p', 'm_n', 'mP', 'oz', 'lb', 't', 'stone', 'grain', 'slug', 'ozt', 'lbt', 'cwt', 'dr', 'dwt', 'long-ton', 'short-ton' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['volume possibilities'] = function () {
  var actual = convert().possibilities('Volume')
    , expected = [ 'mm3', 'cm3', 'ml', 'cl', 'dl', 'l', 'kl', 'm3', 'km3', 'tsp', 'Tbs', 'in3', 'fl-oz', 'cup', 'pnt', 'qt', 'gal', 'ft3', 'yd3', 'gill', 'bbl-oil', 'bbl-beer', 'bu', 'pk', 'fl-oz-UK', 'UK-gal', 'UK-pt', 'UK-gill', 'US-dry-gal', 'US-dry-qt', 'US-dry-pt', 'bdft', 'acre-ft', 'jigger', 'fl-dr' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['volume flow rate possibilities'] = function () {
  var actual = convert().possibilities('VolumeFlowRate')
    , expected = [ 'mm3/s', 'cm3/s', 'ml/s', 'cl/s', 'dl/s', 'l/s', 'l/min', 'l/h', 'kl/s', 'kl/min', 'kl/h', 'm3/s', 'm3/min', 'm3/h', 'km3/s', 'tsp/s', 'Tbs/s', 'in3/s', 'in3/min', 'in3/h', 'fl-oz/s', 'fl-oz/min', 'fl-oz/h', 'cup/s', 'pnt/s', 'pnt/min', 'pnt/h', 'qt/s', 'gal/s', 'gal/min', 'gal/h', 'ft3/s', 'ft3/min', 'ft3/h', 'yd3/s', 'yd3/min', 'yd3/h' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['length possibilities'] = function () {
  var actual = convert().possibilities('Length')
    , expected = [ 'pm', 'fm', 'nm', 'μm', 'mm', 'cm', 'm', 'km', 'Mm', 'Å', 'ly', 'AU', 'pc', 'a0', 'lP', 'in', 'yd', 'ft-us', 'ft', 'mi', 'nMi', 'fathom', 'furlong', 'chain', 'league', 'hand', 'rod' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['temperature possibilities'] = function () {
  var actual = convert().possibilities('Temperature')
    , expected = ['C', 'K', 'Re', 'F', 'R'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['time possibilities'] = function () {
  var actual = convert().possibilities('Time')
    , expected = ['ps', 'ns', 'μs', 'ms', 's', 'min', 'h', 'd', 'week', 'month', 'year', 'fortnight', 'shake', 'svedberg', 'yr-julian', 'common-yr', 'leap-yr', 'sidereal-day', 'sidereal-yr', 'tropical-yr', 'century', 'millennium', 'tP'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['digital possibilities'] = function() {
  var actual = convert().possibilities('Digital')
    , expected = [ 'b', 'Kb', 'Mb', 'Gb', 'Tb', 'B', 'KB', 'MB', 'GB', 'TB' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['partsPer possibilities'] = function() {
  var actual = convert().possibilities('PartsPer')
    , expected = [ 'ppm', 'ppb', 'ppt', 'ppq' ];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['pressure possibilities'] = function() {
  var actual = convert().possibilities('Pressure')
    , expected = [ 'Pa', 'μPa', 'mPa', 'hPa', 'kPa', 'MPa', 'GPa', 'bar', 'torr', 'atm', 'mmHg', 'cmH2O', 'mbar', 'cmHg', 'Ba', 'at', 'psi', 'ksi', 'inHg', 'inH2O'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['speed possibilities'] = function() {
  var actual = convert().possibilities('Speed')
    , expected = [ 'm/s', 'km/h', 'mach', 'c_light', 'mph', 'knot', 'ft/s'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['current possibilities'] = function() {
  var actual = convert().possibilities('Current')
    , expected = [ 'A', 'pA', 'nA', 'μA', 'mA', 'kA', 'MA', 'abA', 'Bi', 'statA', 'a_u_current'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['voltage possibilities'] = function() {
  var actual = convert().possibilities('Voltage')
    , expected = [ 'V', 'nV', 'μV', 'mV', 'kV', 'MV', 'abV', 'statV'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['power possibilities'] = function() {
  var actual = convert().possibilities('Power')
    , expected = [ 'W', 'pW', 'nW', 'μW', 'mW', 'kW', 'MW', 'GW', 'TW', 'hp-mech', 'hp-met', 'hp-elec', 'hp-boiler', 'tonRef'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['reactive power possibilities'] = function() {
  var actual = convert().possibilities('ReactivePower')
    , expected = [ 'VAR', 'mVAR', 'kVAR', 'MVAR', 'GVAR'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['apparent power possibilities'] = function() {
  var actual = convert().possibilities('ApparentPower')
    , expected = [ 'VA', 'mVA', 'kVA', 'MVA', 'GVA'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['energy possibilities'] = function() {
  var actual = convert().possibilities('Energy')
    , expected = [ 'J', 'fJ', 'pJ', 'nJ', 'μJ', 'mJ', 'kJ', 'MJ', 'GJ', 'TJ', 'PJ', 'Wh', 'mWh', 'kWh', 'MWh', 'GWh', 'cal', 'kcal', 'erg', 'eV', 'keV', 'MeV', 'therm', 'quad', 'toe', 'Eh', 'Ry', 'tTNT', 'ft-lb', 'Btu(IT)'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['reactive energy possibilities'] = function() {
  var actual = convert().possibilities('ReactiveEnergy')
    , expected = [ 'VARh', 'mVARh', 'kVARh', 'MVARh', 'GVARh'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['frequency possibilities'] = function() {
  var actual = convert().possibilities('Frequency')
    , expected = [ 'Hz', 'μHz', 'mHz', 'kHz', 'MHz', 'GHz', 'THz', 'rpm', 'deg/s', 'rad/s'];
  assert.deepEqual(actual.sort(), expected.sort())
};

tests['illuminance possibilities'] = function() {
    var actual = convert().possibilities('Illuminance')
      , expected = [ 'lx', 'ft-cd'];
    assert.deepEqual(actual.sort(), expected.sort())
};

tests['acceleration possibilities'] = function() {
  var actual = convert().possibilities('Acceleration')
    , expected = [ 'km/s2', 'm/s2', 'dm/s2', 'cm/s2', 'mm/s2', 'g-force', 'in/s2', 'ft/s2', 'yd/s2', 'mi/s2', 'g-force:US'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['area-moment possibilities'] = function() {
  var actual = convert().possibilities('Area-moment')
    , expected = [ 'm4', 'cm4', 'mm4', 'in4', 'ft4'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['area possibilities'] = function() {
  var actual = convert().possibilities('Area')
    , expected = [ 'mm2', 'cm2', 'm2', 'ha', 'km2', 'a', 'barn', 'in2', 'yd2', 'ft2', 'ac', 'mi2', 'circ-mil', 'darcy'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['force possibilities'] = function() {
  var actual = convert().possibilities('Force')
    , expected = [ 'dyn', 'N', 'μN', 'mN', 'kN', 'MN', 'daN', 'kgf', 'tfM', 'pond', 'kp', 'a_u_force', 'lbf', 'kipf', 'pdl', 'tfs', 'tfl'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['moment possibilities'] = function() {
  var actual = convert().possibilities('Moment')
    , expected = [ 'μNm', 'Nmm', 'Ncm', 'Nm', 'kNm', 'kgfm', 'tfMm', 'tfsm', 'tflm', 'lbf-in', 'lbf-ft', 'pdl-ft', 'pdl-in'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['mass-moment possibilities'] = function() {
  var actual = convert().possibilities('Mass-moment')
    , expected = [ 'kg*m2', 'kg*cm2', 'kg*mm2', 'kgfms2', 'lb-in2', 'lb-ft2', 'lbf-ins2', 'lbf-fts2'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['section-modulus possibilities'] = function() {
  var actual = convert().possibilities('Section-modulus')
    , expected = [ 'zm3', 'zcm3', 'zmm3', 'zin3', 'zft3'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['thermal-expansion possibilities'] = function() {
  var actual = convert().possibilities('Thermal-expansion')
    , expected = [ 'mm/mm', 'cm/cm', 'm/m', 'in/in', 'yd/yd', 'ft-us/ft-us', 'ft/ft'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['thermal-conductivity possibilities'] = function() {
  var actual = convert().possibilities('Thermal-conductivity')
    , expected = [ 'W/mm/C', 'W/cm/C', 'mW/m/C', 'cW/m/C', 'W/m/C', 'kW/m/C', 'W/m/K', 'kW/m/K', 'Btu.in/hr/sq.ft/F', 'Btu.in/s/sq.ft/F', 'Btu/hr/ft/F'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['specific-heat-capacity possibilities'] = function() {
  var actual = convert().possibilities('Specific-heat-capacity')
    , expected = [ 'J/g/C', 'J/kg/C', 'mJ/kg/C', 'kJ/kg/C', 'mJ/kg/K', 'J/kg/K', 'kJ/kg/K', 'kgf-m/kg/C', 'Btu/lbm/F'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['stefan-boltzmann possibilities'] = function() {
  var actual = convert().possibilities('Stefan-Boltzmann')
    , expected = [ 'W/m2/K4', 'Btu/hr/sq.ft/R4'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['stress-intensity-factor possibilities'] = function() {
  var actual = convert().possibilities('Stress-Intensity-Factor')
    , expected = [ 'Pa-sqrt(m)', 'kPa-sqrt(m)', 'hPa-sqrt(m)', 'MPa-sqrt(m)', 'psi-sqrt(in)', 'ksi-sqr(in)'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['j-integral possibilities'] = function() {
  var actual = convert().possibilities('J-integral')
    , expected = [ 'J/m2', 'kJ/m2', 'ft-lbs/sqin'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['crack-growth-rate-corrparam possibilities'] = function() {
  var actual = convert().possibilities('Crack-growth-rate-CorrParam')
    , expected = [ 'MPam/h'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['percent possibilities'] = function() {
  var actual = convert().possibilities('Percent')
    , expected = [ 'percent'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['density possibilities'] = function() {
  var actual = convert().possibilities('Density')
    , expected = [ 'g/cm3', 'g/m3', 'kg/m3', 't/mm3', 'kg/l', 'g/l', 'ozpcin', 'ozpcft', 'ozspg', 'ozlpg', 'tspcy', 'tlpcy', 'lbpcin', 'lbpcft', 'lbpcy', 'lbspg', 'lblpg', 'slpcft'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['boltzmann possibilities'] = function() {
  var actual = convert().possibilities('Boltzmann')
    , expected = [ 'J/K', 'ev/K', 'ft-lb/R'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['linearcte possibilities'] = function() {
  var actual = convert().possibilities('LinearCTE')
    , expected = [ '1/C', '/F', '1/K', '/R'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['pace possibilities'] = function() {
  var actual = convert().possibilities('Pace')
    , expected = [ 'min/km', 's/m', 'min/mi', 's/ft'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['angle possibilities'] = function() {
  var actual = convert().possibilities('Angle')
    , expected = [ 'rad', 'deg', 'grad', 'arcmin', 'arcsec', 'rev', 'mil'];
  assert.deepEqual(actual.sort(), expected.sort());
};

tests['all possibilities'] = function () {
  var actual = convert().possibilities()
    // Please keep these sorted for maintainability
    , expected = [
        '1/C', '/F', '1/K', '/R',
        'A', 'B', 'Btu(IT)', 'Btu.in/hr/sq.ft/F', 'Btu.in/s/sq.ft/F', 'Btu/hr/ft/F', 'Btu/hr/sq.ft/R4', 'Btu/lbm/F',
        'C', 'F', 'GB', 'GHz', 'GJ', 'GPa', 'GVA', 'GVAR', 'GVARh', 'GW', 'GWh', 'Gb',
        'Hz', 'J', 'J/K', 'J/g/C', 'J/kg/C', 'J/kg/K', 'J/m2',
        'K', 'KB', 'Kb', 'MA', 'MB', 'MHz', 'MJ', 'MN', 'MPa', 'MPa-sqrt(m)', 'MPam/h', 'MV', 'MVA', 'MVAR', 'MVARh', 'MW', 'MWh', 'Mb',
        'N', 'Ncm', 'Nm', 'Nmm',
        'Pa', 'Pa-sqrt(m)', 'PJ', 'R', 'TB', 'THz', 'TJ', 'TW', 'Tb', 'Tbs', 'Tbs/s',
        'V', 'VA', 'VAR', 'VARh',
        'W', 'W/cm/C', 'W/m/C', 'W/m/K', 'W/m2/K4', 'W/mm/C', 'Wh',
        'ac', 'arcmin', 'arcsec', 'atm',
        'AU',
        'Å',
        'b', 'bar', 'bbl-beer', 'bbl-oil', 'bu',
        'cW/m/C', 'cal', 'chain', 'cl', 'cl/s', 'cmH2O', 'cm', 'cm/cm', 'cm/s2', 'cm2', 'cm3', 'cm3/s', 'cm4',
        'cup', 'cup/s',
        'Da', 'd', 'daN', 'deg', 'deg/s', 'dl', 'dl/s', 'dm/s2', 'dyn', 'dz',
        'ea', 'eV', 'erg', 'ev/K',
        'fl-oz', 'fl-oz-UK', 'fl-oz/h', 'fl-oz/min', 'fl-oz/s', 'fortnight', 'ft', 'ft-cd', 'ft-lb/R', 'ft-lbs/sqin', 'ft-us', 'ft-us/ft-us', 'ft/ft', 'ft/s', 'ft/s2', 'ft2', 'ft3', 'ft3/h', 'ft3/min', 'ft3/s', 'ft4', 'fathom', 'furlong',
        'g', 'g-force', 'g-force:US', 'gal', 'gal/h', 'gal/min', 'gal/s', 'gill', 'g/cm3', 'g/m3', 'g/l', 'grad', 'grain',
        'h', 'hPa', 'hPa-sqrt(m)', 'ha', 'hp-boiler', 'hp-elec', 'hp-mech', 'hp-met',
        'in', 'in/in', 'inH2O', 'inHg', 'in/s2', 'in2', 'in3', 'in3/h', 'in3/min', 'in3/s', 'in4',
        'kA', 'kHz', 'kJ', 'kJ/kg/C', 'kJ/kg/K', 'kJ/m2', 'kN', 'kNm', 'kPa', 'kPa-sqrt(m)', 'kV', 'kVA', 'kVAR', 'kVARh', 'kW', 'kW/m/C', 'kW/m/K', 'kWh', 'kp', 'kcal', 'keV',
        'kg', 'kg*cm2', 'kgf', 'kgf-m/kg/C', 'kgfm', 'kgfms2', 'kg*m2', 'kg*mm2', 'kg/m3', 'kg/l', 'kipf',
        'kl', 'kl/h', 'kl/min', 'kl/s', 'km', 'km/h', 'km/s2', 'km2', 'km3', 'km3/s', 'knot', 'ksi', 'ksi-sqr(in)',
        'l', 'l/h', 'l/min', 'l/s', 'lb', 'lb-ft2', 'lb-in2', 'lbf', 'lbf-ft', 'lbf-fts2', 'lbf-in', 'lbf-ins2', 'lblpg', 'lbpcft', 'lbpcin', 'lbpcy', 'lbspg', 'ly', 'lx',
        'm', 'm/m', 'm/s', 'm/s2', 'm2', 'm3', 'm3/h', 'm3/min', 'm3/s', 'm4', 'mA', 'mHz', 'mJ', 'mJ/kg/C', 'mJ/kg/K', 'mN', 'mPa', 'mV', 'mVA', 'mVAR', 'mVARh', 'mW', 'mW/m/C', 'mWh', 'mbar', 'mg', 'mi', 'mi/s2', 'mi2', 'min', 'min/km', 'min/mi', 'ml', 'ml/s', 'mm', 'mm/mm', 'mm/s2', 'mm2', 'mm3', 'mm3/s', 'mm4', 'mmHg', 'month', 'ms', 'mt',
        'MeV',
        'nA', 'nJ', 'nMi', 'nV', 'nW', 'nm', 'ns',
        'oz', 'ozlpg', 'ozpcft', 'ozpcin', 'ozspg',
        'pA', 'pJ', 'pW', 'pc', 'pdl', 'pdl-ft', 'pdl-in', 'percent', 'pk', 'pnt', 'pnt/h', 'pnt/min', 'pnt/s', 'pond', 'ppb', 'ppm', 'ppq', 'ppt', 'psi', 'psi-sqrt(in)',
        'qt', 'qt/s', 'quad',
        'rad', 'rad/s', 'rpm',
        's', 's/ft', 's/m', 'shake', 'slpcft', 'slug', 'stone', 'svedberg',
        't', 'tfM', 'tfMm', 'tfl', 'tflm', 'tfs', 'tfsm', 'therm', 'tlpcy', 'toe', 'tonRef', 'torr', 't/mm3', 'tsp', 'tsp/s', 'tspcy',
        'u',
        'week',
        'yd', 'yd/s2', 'yd/yd', 'yd2', 'yd3', 'yd3/h', 'yd3/min', 'yd3/s', 'year', 'yr-julian',
        'fJ', 'zcm3', 'zft3', 'zin3', 'zm3', 'zmm3', 'μA', 'μHz', 'μJ', 'μN', 'μPa', 'μV', 'μW', 'μNm', 'μg', 'μm', 'μs',
        'Ah', 'mAh', 'c', 'mC', 'μC', 'nC', 'pC',
        'Pa*s', 'P', 'cP',
        'm2/s', 'St', 'cSt',
        'N*m', 'kN*m', 'MN*m', 'lbf*ft', 'ozf*in',
        'N/m', 'mN/m', 'dyn/cm',
        'Gy', 'Sv', 'mGy', 'mSv', 'μGy', 'μSv', 'RAD', 'rem',
        'Bq', 'μBq', 'kBq', 'MBq', 'GBq', 'TBq', 'Ci', 'mCi', 'μCi', 'Rd',
        'Wb', 'nWb', 'mWb', 'μWb', 'kWb', 'Mx',
        'T', 'pT', 'nT', 'μT', 'mT', 'G',
        'A/m', 'kA/m', 'Oe',
        'cd/m2', 'sb', 'La', 'fL',
        'sr', 'deg2',
        'V/m', 'kV/m', 'MV/m', 'mV/m',
        'mol/s', 'mol/min', 'mmol/s', 'μmol/s',
        'dBW', 'dBm',
        'dB', 'Np',
        'Ω', 'mΩ', 'kΩ', 'MΩ', 'GΩ',
        'S', 'mS', 'μS', 'nS',
        'pF', 'nF', 'μF', 'mF',
        'H', 'mH', 'μH',
        'lm', 'mlm', 'klm',
        'cd', 'mcd', 'kcd',
        'mol', 'mmol', 'μmol', 'nmol', 'pmol',
        'kat', 'mkat', 'μkat', 'nkat',
        // New units added for Pint parity
        'pm', 'fm', 'Mm', 'league', 'hand', 'rod',
        'pg', 'ng', 'ct', 'ozt', 'lbt', 'cwt', 'dr', 'dwt', 'long-ton', 'short-ton',
        'ps', 'common-yr', 'leap-yr', 'sidereal-day', 'sidereal-yr', 'tropical-yr', 'century', 'millennium',
        'Re',
        'rev', 'mil',
        'mach', 'c_light', 'mph',
        'a', 'barn', 'circ-mil', 'darcy',
        'UK-gal', 'UK-pt', 'UK-gill', 'US-dry-gal', 'US-dry-qt', 'US-dry-pt', 'bdft', 'acre-ft', 'jigger', 'fl-dr',
        'cmHg', 'Ba', 'at',
        'Eh', 'Ry', 'tTNT', 'ft-lb',
        'reyn',
        'abA', 'Bi', 'statA',
        'abV', 'statV',
        'abΩ', 'statΩ',
        'abF',
        'abH', 'statH',
        'mho', 'abS',
        'faraday', 'abC', 'statC', 'Fr', 'e',
        // Physical constants added to existing measures
        'a0', 'lP', 'm_e', 'm_p', 'm_n', 'mP', 'tP', 'a_u_force', 'a_u_current', 'a_u_E',
        // New constant measures
        'J*s', 'eV*s', 'erg*s',
        'J/mol/K', 'cal/mol/K', 'L*atm/mol/K',
        'A*m2', 'mu_B', 'mu_N', 'erg/G',
        '1/m', '1/cm',
        'F/m', 'pF/m', 'nF/m',
        'H/m', 'μH/m', 'mH/m',
        'N*m2/C2',
        'W*m2', 'mW*m2',
        'm*K', 'cm*K', 'mm*K',
        // New CAD pre/post-processor measures (LineLoad owns N/m, already listed above)
        'N/mm', 'N/cm', 'kN/m', 'lbf/ft', 'lbf/in', 'kip/ft',
        'N/m3', 'kN/m3', 'lbf/ft3', 'lbf/in3',
        'W/m2', 'kW/m2', 'mW/m2', 'Btu/hr/ft2',
        'W/m2/K', 'kW/m2/K', 'Btu/hr/ft2/F',
        'W/m3', 'kW/m3', 'MW/m3', 'Btu/hr/ft3',
        'kg/s', 'g/s', 'kg/min', 'kg/h', 't/h', 'lb/s', 'lb/min', 'lb/h',
        'A/m2', 'kA/m2', 'A/cm2', 'A/mm2',
        'C/m3', 'mC/m3', 'μC/m3', 'C/cm3',
        'C/m2', 'mC/m2', 'μC/m2', 'C/cm2',
        // Temperature-gradient, Electrical-conductivity, Compressibility and Piezo-coefficient measures
        'K/m', 'F/ft',
        'S/m',
        'S/cm', 'mS/cm', 'μS/cm', 'mS/m', 'kS/m', 'MS/m',
        '1/Pa', '1/psi',
        'm/V',
        // Stiffness shares N/m, kN/m, N/mm, lbf/ft and lbf/in with LineLoad, so they are listed twice
        'N/m', 'kN/m', 'MN/m', 'N/mm', 'kN/mm', 'lbf/in', 'lbf/ft', 'kip/in',
        'N*m/rad', 'kN*m/rad', 'MN*m/rad', 'lbf*in/rad', 'lbf*ft/rad', 'kip*in/rad', 'kip*ft/rad',
        // Temperature-difference shares K, C, F and R with Temperature, so they are listed twice
        'K', 'C', 'F', 'R',
        // Resistance-per-length, Linear-density and Root-pressure
        'Ω/m', 'mΩ/m', 'μΩ/m', 'Ω/km', 'Ω/ft', 'Ω/kft', 'Ω/mi',
        'kg/m', 'g/m', 'kg/km', 'lb/ft', 'lb/in', 'lb/yd',
        'sqrt(Pa)', 'sqrt(kPa)', 'sqrt(MPa)', 'sqrt(GPa)', 'sqrt(psi)', 'sqrt(ksi)',
        // Linear-power
        'W/m', 'W/cm', 'kW/m', 'MW/m', 'Btu/hr/ft', 'kW/ft',
        // Moment-per-length
        'N*m/m', 'N*mm/mm', 'kN*m/m', 'MN*m/m', 'lbf*in/in', 'lbf*ft/ft', 'kip*in/in', 'kip*ft/ft',
        // Warping-constant
        'm6', 'cm6', 'mm6', 'in6', 'ft6',
        // Bimoment
        'N*m2', 'N*mm2', 'kN*cm2', 'kN*m2', 'MN*m2', 'lbf*in2', 'lbf*ft2', 'kip*in2', 'kip*ft2',
        // Twist-rate
        'rad/m', 'rad/mm', 'deg/m', 'rad/in', 'rad/ft', 'deg/in', 'deg/ft',
        // Damping-coefficient
        'N*s/m', 'N*s/mm', 'kN*s/m', 'MN*s/m', 'lbf*s/in', 'lbf*s/ft', 'kip*s/in', 'kip*s/ft',
        // Rotational-damping
        'N*m*s/rad', 'kN*m*s/rad', 'MN*m*s/rad', 'lbf*in*s/rad', 'lbf*ft*s/rad', 'kip*in*s/rad', 'kip*ft*s/rad',
        // Angular-velocity
        'radps', 'degps', 'rev/min',
        // Strain-rate
        '1/s', '1/min', '1/h',
        // Molar-energy
        'J/mol', 'kJ/mol',
        // Specific-energy
        'J/kg', 'kJ/kg', 'Btu/lb'
  ];
  // merge currency codes
  expected = expected.concat(getCurrencyCodes());
  try {
    assert.deepEqual(actual.sort(), expected.sort());
  }
  catch (e) {
    // This gets too long, and gets truncated
    process.stderr.write(e + '\n');
    throw e;
  }
};

module.exports = tests;
