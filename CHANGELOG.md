# Changelog

All notable changes to this project will be documented in this file.

## [2.18.0] - 2026-12-29

Nine new measures, for members that warp, for dashpots, for creep and for latent heat. No existing unit changes, and none of the new abbreviations is shared.

- **Warping-constant** (SI base `m6`), for the warping constant Iw (Cw) of an open thin-walled section: `m6`, `cm6`, `mm6`, `in6`, `ft6`.
- **Bimoment** (SI base `N*m2`), for the bimoment of a member whose warping is restrained: `N*m2`, `N*mm2`, `kN*cm2`, `kN*m2`, `MN*m2`, `lbf*in2`, `lbf*ft2`, `kip*in2`, `kip*ft2`.
- **Twist-rate** (SI base `rad/m`), for the rate of twist of a member: `rad/m`, `rad/mm`, `deg/m`, `rad/in`, `rad/ft`, `deg/in`, `deg/ft`.
- **Damping-coefficient** (SI base `N*s/m`), for the force per unit speed of a dashpot: `N*s/m`, `N*s/mm`, `kN*s/m`, `MN*s/m`, `lbf*s/in`, `lbf*s/ft`, `kip*s/in`, `kip*s/ft`.
- **Rotational-damping** (SI base `N*m*s/rad`), for the moment per unit angular speed of a rotational dashpot: `N*m*s/rad`, `kN*m*s/rad`, `MN*m*s/rad`, `lbf*in*s/rad`, `lbf*ft*s/rad`, `kip*in*s/rad`, `kip*ft*s/rad`.
- **Angular-velocity** (SI base `radps`), for an angular velocity: `radps`, `degps`, `rev/min`.
- **Strain-rate** (SI base `1/s`), for a strain per unit time, such as a creep rate: `1/s`, `1/min`, `1/h`.
- **Molar-energy** (SI base `J/mol`), for an energy per amount of substance, such as an activation energy: `J/mol`, `kJ/mol`.
- **Specific-energy** (SI base `J/kg`), for a latent heat or a specific enthalpy: `J/kg`, `kJ/kg`, `Btu/lb`.
- `rad/s`, `deg/s` and `rpm` stay units of Frequency (base `Hz`). Angular-velocity has abbreviations of its own, so that a `rad/s` written without a measure still means what it did.
- Sources of the factors: every factor is made from exact definitions. NIST SP 811 App. B.8: in = 0.0254 m, ft = 0.3048 m, lb = 0.45359237 kg, g = 9.80665 m/s², Btu_IT = 1055.05585262 J, hence lbf = 4.4482216152605 N, kip = 1000 lbf and `Btu/lb` = 2326 J/kg. A degree is π/180 rad and a revolution 2π rad; min = 60 s, h = 3600 s. The rest are SI prefixes.
- `pint-check` maps all the new units (`reference.json` is to be generated again with pint 0.26.1). Registry: run `scripts/gen-registry.js` again after upgrading.

## [2.17.0] - 2026-12-23

**Electrical-conductivity** had one unit, `S/m`, so a value could not be shown in any other. It gains the six that are in use: `S/cm`, `mS/cm`, `μS/cm`, `mS/m`, `kS/m`, `MS/m`. The base stays `S/m`, no existing unit changes, and none of the new abbreviations is shared.

- `pint-check` maps all seven units. Registry: run `scripts/gen-registry.js` again after upgrading.

## [2.16.0] - 2026-11-29

New measure **Moment-per-length** (SI base `N*m/m`), for a moment per unit length: a plate or shell's bending and twisting moment resultants Mx, My, Mxy, or a line moment along an edge. The length cancels dimensionally, but the measure is kept apart from Force so that a moment resultant is never shown or converted as a force. No existing unit changes, and none of the new abbreviations is shared.

- Units: `N*m/m`, `N*mm/mm`, `kN*m/m`, `MN*m/m`, `lbf*in/in`, `lbf*ft/ft`, `kip*in/in`, `kip*ft/ft`. Spelt as Torque and Rotational-stiffness spell a force times a length (`N*m`, `N*m/rad`); every factor is read from the library's own Force and Length units, (force × lever) / per-length, and the metric/imperial ratio is Force's. Imperial anchor `lbf*in/in` = 1 lbf = 4.4482216152605 N*m/m (NIST SP 811 App. B.8: lb = 0.45359237 kg, g = 9.80665 m/s²).
- `pint-check` maps all eight units (pint 0.26.1; `reference.json` regenerated). Registry: run `scripts/gen-registry.js` again after upgrading.

## [2.15.0] - 2026-11-27

New measure **Linear-power** (SI base `W/m`), for power per unit length: a fuel rod's linear heat rate q', a heater cable's rating, a line's loss per length. No existing unit changes, and none of the new abbreviations is shared.

- Units: `W/m`, `W/cm`, `kW/m`, `MW/m`, `Btu/hr/ft`, `kW/ft`. Imperial anchor `Btu/hr/ft` = 1055.05585262/(3600 × 0.3048) W/m = 0.9615193 W/m (NIST SP 811 App. B.8: Btu_IT/h = 0.2930711 W, ft = 0.3048 m exactly); `kW/ft` = 1000/0.3048 W/m.
- `pint-check` maps all six units (pint 0.26.1; `reference.json` regenerated). Registry: run `scripts/gen-registry.js` again after upgrading.

## [2.14.0] - 2026-11-10

Three new measures, for engineering quantities that had no unit: a line's impedance per length, a belt's mass per length, and the elastic coefficient of contact stress. No existing unit changes, and none of the new abbreviations is shared.

- New measure **Resistance-per-length** (SI base `Ω/m`): `Ω/m`, `mΩ/m`, `μΩ/m`, `Ω/km`, `Ω/ft`, `Ω/kft`, `Ω/mi`. For a conductor's series resistance or reactance per length (IEC 60909 line and cable data). Imperial anchor `Ω/ft` = 1/0.3048 Ω/m.
- New measure **Linear-density** (SI base `kg/m`): `kg/m`, `g/m`, `kg/km`, `lb/ft`, `lb/in`, `lb/yd`. For the mass per length of a belt, chain, cable or bar. Imperial anchor `lb/ft` = 0.45359237/0.3048 kg/m.
- New measure **Root-pressure** (SI base `sqrt(Pa)`): `sqrt(Pa)`, `sqrt(kPa)`, `sqrt(MPa)`, `sqrt(GPa)`, `sqrt(psi)`, `sqrt(ksi)`. For the elastic coefficient of Hertz contact stress (ISO 6336 Z_E, AGMA C_p), quoted in √MPa or √psi. Imperial anchor `sqrt(psi)` = √(4.4482216152605/0.0254²) √Pa; 2300 √psi = 190.98 √MPa.
- Every factor follows from the exact definitions in `lib/constants.js`, and `pint-check` maps all 19 units (pint 0.26.1; `reference.json` regenerated). Pint has no kilofoot, so `Ω/kft` maps to `ohm / (1000 * foot)`.
- Registry: `scripts/gen-registry.js` emits the three measures. The `sqrt(…)` units render as `$\sqrt{Pa}$` and so on (new entries in `LATEX_OVERRIDES`). Run it again after upgrading.

## [2.13.0] - 2026-10-21

New measure **Temperature-difference** (a change or interval, not a point on a scale), and `K`, `C`, `F`, `R` become shared abbreviations.

- New measure **Temperature-difference** (SI base `K`, a kelvin difference): `K` = 1 K, `C` (delta degree Celsius) = 1 K, `F` (delta degree Fahrenheit) = 5/9 K, `R` (degree Rankine difference) = 5/9 K. Scale only, no offset: `convert(10).from('C', 'Temperature-difference').to('K', 'Temperature-difference')` is 10, `convert(18).from('F', 'Temperature-difference').to('K', 'Temperature-difference')` is 10. Source: NIST SP 811 (2008) 4.2.1.1 (a Celsius interval equals the kelvin interval) and Appendix B.8 (a Fahrenheit or Rankine interval is 5/9 K). Metric anchor `K`, imperial anchor `F`.
- `K`, `C`, `F` and `R` are now shared by Temperature and Temperature-difference (list in `scripts/sharedAbbreviations.js`), by the shared-abbreviation rule of 2.12.0. `Re` stays Temperature only.
- Behaviour change (breaking for Temperature by abbreviation alone): `convert(0).from('C').to('K')` and `describe('C')` now throw `Ambiguous unit C: it belongs to the measures Temperature, Temperature-difference...`. Consumers that convert temperatures by abbreviation alone must pass `'Temperature'`: `convert(0).from('C', 'Temperature').to('K')`. `.to` with no measure resolves inside the measure of `from`. `convert().possibilities()` with no origin and no measure lists `K`, `C`, `F` and `R` twice. Every other abbreviation behaves as before.
- `pint-check`: mapped to pint `kelvin`, `delta_degC`, `delta_degF`, `degR`; `reference.json` regenerated (pint 0.26.1).
- Registry: `scripts/gen-registry.js` emits `Temperature-difference` with siunit `K` and imperialunit `F`. Run it again after upgrading.

## [2.12.0] - 2026-10-20

New measures, and units are now identified by (measure, abbreviation).

- New measure **Stiffness** (translational spring stiffness, SI base `N/m`): `N/m`, `kN/m`, `MN/m`, `N/mm`, `kN/mm`, `lbf/in`, `lbf/ft`, `kip/in`. Imperial anchor `lbf/in` (1 lbf/in = 175.126835 N/m, from 1 lbf = 4.4482216152605 N and 1 in = 0.0254 m).
- New measure **Rotational-stiffness** (SI base `N*m/rad`): `N*m/rad`, `kN*m/rad`, `MN*m/rad`, `lbf*in/rad`, `lbf*ft/rad`, `kip*in/rad`, `kip*ft/rad`. Imperial anchor `lbf*in/rad`. No collision with Torque or Moment.
- `from`, `to`, `describe` and `getUnit` accept the measure as an optional second argument: `convert(1).from('lbf/in', 'Stiffness').to('N/m', 'Stiffness')`. `.to` with no measure resolves inside the measure of `from`.
- Five abbreviations are now shared by LineLoad and Stiffness: `N/m`, `N/mm`, `kN/m`, `lbf/in`, `lbf/ft` (list in `scripts/sharedAbbreviations.js`). `scripts/check-collisions.js` now fails on a duplicate abbreviation inside one measure, and on any cross-measure share that is not listed.
- Behaviour changes (all follow from shared abbreviations; every other abbreviation behaves exactly as before):
  - `from(sharedAbbr)` and `describe(sharedAbbr)` with no measure throw `Ambiguous unit N/m: it belongs to the measures LineLoad, Stiffness...` instead of resolving to LineLoad. Consumers that convert LineLoad values by abbreviation alone must pass `'LineLoad'`.
  - `convert().possibilities()` with no origin and no measure lists each shared abbreviation once per measure that has it.
  - `to(sharedAbbr)` with no measure resolves inside the measure of `from`. If `from` is in an unrelated measure the error is now `Ambiguous unit` rather than `Cannot convert incompatible measures`.
  - The same abbreviation in two different measures is no longer treated as the same unit: `from('N/m', 'LineLoad').to('N/m', 'Stiffness')` throws `Cannot convert incompatible measures`.
  - Naming a measure that lacks the unit throws `Unsupported unit X in <measure>, use one of:` with that measure's units only.
- Registry: `scripts/gen-registry.js` emits both measures with LaTeX (`$N.m^{-1}$`, `$kip.in^{-1}$`, `$N\cdot m.rad^{-1}$`) and siunit/imperialunit `N/m` / `lbf/in` and `N*m/rad` / `lbf*in/rad`. `latexUnits.json` is keyed by abbreviation, and a shared abbreviation has the same LaTeX in both measures.
- Run `scripts/gen-registry.js` again after upgrading.

## [2.11.0] - 2026-10-12

Unit keys are now the tag-grammar spelling only (SI symbols joined with `*` and `/`, bare integer exponents). Consumers must replace the removed keys; there are no aliases. Consumers install from git tags (ganaka-ui pins `#v2.10.0`) and run `scripts/gen-registry.js`, so re-run it after upgrading.

Removed keys and their replacements:

| Measure | Removed | Use |
|---|---|---|
| Density | `kgpcm` | `kg/m3` |
| Density | `gpcc` | `g/cm3` |
| Density | `gpcm` | `g/m3` |
| Density | `tpcmm` | `t/mm3` |
| Density | `kgpl` | `kg/l` |
| Density | `gpl` | `g/l` |
| Mass-moment | `kgm2` | `kg*m2` |
| Mass-moment | `kgcm2` | `kg*cm2` |
| Mass-moment | `kgmm2` | `kg*mm2` |
| J-integral | `J/sqm` | `J/m2` |
| J-integral | `kJ/sqm` | `kJ/m2` |
| LinearCTE | `/C` | `1/C` |
| LinearCTE | `/K` | `1/K` |

Also in this release:

- LinearCTE no longer applies absolute-temperature offsets: a coefficient is per temperature interval, so 1 /K = 5/9 /F (NIST SP 811 App. B.8). The measure's metric anchor is now `1/K`.
- New measures: Temperature-gradient (`K/m`, `F/ft`), Electrical-conductivity (`S/m`), Compressibility (`1/Pa`, `1/psi`), Piezo-coefficient (`m/V`).
- Density `tpcmm` (now `t/mm3`) is named a metric tonne per cubic millimetre, matching its factor.
- Registry LaTeX: `kg/m^{3}`, `kg\cdot m^{2}`, `J/m^{2}`, `^{\circ}C^{-1}`, `K^{-1}` for the new keys.
- Anchors changed in the generated registry: Density `kg/m3`, Mass-moment `kg*m2`, J-integral `J/m2`, LinearCTE `1/K`.

Angle base is now the radian (breaking for anything that assumed degrees):

- The Angle anchor is `rad` and every unit is re-expressed exactly against it (`deg` = pi/180, `grad` = pi/200, `arcmin` = pi/10800, `arcsec` = pi/648000, `rev` = 2 pi, `mil` = 2 pi/6400). The generated `latexUnitTypes` siunit for Angle changes from `deg` to `rad`, so scripts now receive radians. Angle-to-angle conversions are unchanged; no other measure embeds an angle base (Frequency `deg/s` and `rad/s` are expressed in Hz, Solid-angle `deg2` is already (pi/180)^2 sr).

Conversion factors corrected. Metric/imperial anchor ratios and many inner factors are now derived from exact definitions in `lib/constants.js` (ft = 0.3048 m, in = 0.0254 m, yd = 0.9144 m, lb = 0.45359237 kg, g = 9.80665 m/s2, Btu_IT = 1055.05585262 J, 5/9 K per degree Rankine; NIST SP 811 App. B.8 and the 1959 international yard and pound agreement). Previously wrong or inverted, with the size of the error:

| Unit or ratio | Was | Now | Error |
|---|---|---|---|
| J-integral ft-lbs/sqin to J/m2 | 0.000475511 (inverted) | 2101.522 | factor 4.4e6 |
| Stefan-Boltzmann Btu/hr/sq.ft/R4 to W/m2/K4 | 0.3005 | 33.11563 | factor 110 |
| Boltzmann ft-lb/R to J/K | 7.24e22 (k_B used as the ratio, with `anchor_shift`) | 2.44047 | factor 3e22 |
| Boltzmann ev/K | 1/k_B with `anchor_shift` | 1.602176634e-19 J/K | factor 4e41 |
| Area-moment in4 to m4 | 1/2400000 | 1/2402509.61 | 1.05e-3 |
| Area-moment ft4 | 1/207346 in4 | 20736 in4 | factor 4.3e9 |
| Stress-Intensity-Factor ksi-sqr(in) to MPa-sqrt(m) | 1.0978334 | 1.0988435 | 9.2e-4 |
| Temperature-gradient F/ft to K/m | 1/0.5485961 | (5/9)/0.3048 | 8e-5 |
| Force kgf, tfM; Mass-moment kgfms2; Specific-heat kgf-m/kg/C | inverted (1/9.80665 etc.) | 9.80665 etc. | factor 96 |
| Moment pdl-ft, pdl-in | inverted (43.62 and 523.5 N m) | 0.04214011 and 0.003511676 N m | factor 1035 |
| Thermal-conductivity Btu.in/hr/sq.ft/F | 20.77 W/m/K | 0.1442279 | factor 144 |
| Thermal-conductivity Btu.in/s/sq.ft/F | 0.005711 W/m/K | 519.2204 | factor 9.1e4 |
| Section-modulus zcm3, zmm3 | 1e6, 1e9 zm3 (inverted) | 1e-6, 1e-9 | factor 1e12, 1e18 |
| Thermal-conductivity W/mm/C, W/cm/C | 1e-3, 1e-2 W/m/C (inverted) | 1e3, 1e2 | factor 1e6, 1e4 |
| Specific-heat J/g/C | 1e-3 J/kg/C (inverted) | 1e3 | factor 1e6 |
| Specific-heat mJ/kg/C, mJ/kg/K | 1e3 (milli key, mega value) | 1e-3, named Milli-Joule | factor 1e6 |

Truncated decimals replaced by exact or derived values (relative error of the old value): Volume and VolumeFlowRate fl oz, in3, ft3 (4.6e-6); Density long ton and imperial densities (2.9e-6); Area ft2 (9.7e-7); Section-modulus in3 (2.6e-7); Length and Acceleration ft (3.2e-8); Stefan-Boltzmann and thermal-conductivity Btu factors (1.9e-7); Energy Btu_IT (1.4e-7), `quad` (4e-6) and `ft-lb`; Torque and Moment lbf ft (6.7e-8); HeatGen (1.3e-7); Illuminance footcandle (3.9e-8); Mass `slug`, `ozt`, `lbt`, `dwt` (1.5e-6); Length `pc` (7e-6); Pressure `mmHg`, `cmHg` (3e-6), `inHg` and `inH2O`; Moment `tfsm`, `tflm` (4e-7); Power `hp-mech` (2e-9) and `tonRef` (1e-8); Speed `knot` and `ft/s` (4e-7, 2.7e-7); Pace `min/mi` (3.2e-6); Viscosity `reyn` (4e-8); Luminance `fL`; Charge `statC`, `Fr` and Current `statA` (2.9e-7); Resistance `statΩ` and Inductance `statH` (6e-6); Force `a_u_force` (1.6e-8); Length `nMi` is exactly 1852 m and `ft-us` exactly 1200/3937 m. `therm` stays 105,506,000 J (NIST, EC therm).

Every physical unit is now checked against pint 0.26.1 to 1e-12, for every pair of units in its measure (`test/pint.js`, `pint-check/`). Only Currency and Speed `mach` are excluded. The check found these, now fixed (relative error of the old value):

- Physical constants move from CODATA 2018 to CODATA 2022. Atomic and Planck units are now derived from the constants in `lib/constants.js` instead of rounded published values: Mass `m_e` (1.4e-9), `m_p` (1.4e-9), `m_n` (1.5e-9), `u` and `Da` (1.4e-9), `mP` (1.3e-9); Length `a0` (6.8e-10), `lP` (1.5e-8); Time `tP` (8.3e-8); Force `a_u_force` (6.7e-10); Electric-field `a_u_E` (6.8e-10); Magnetic-moment `mu_B`, `mu_N` (1.4e-9); Energy `Ry` (1.4e-12), `Eh` (2.5e-13).
- Charge `faraday` is exactly e N_A (3.4e-11).
- Logarithmic-ratio `Np` is exactly 20/ln 10 dB (7.5e-12).
- Area `darcy` is exactly 1 cP cm2/(s atm) (3.4e-8).
- Time `sidereal-day`, `sidereal-yr` and `tropical-yr` use the full J2000 values (3.6e-10, 7.5e-9, 7.9e-9).

Other fixes:

- The Moment and Mass-moment imperial anchor units are now `lbf-ft` and `lb-ft2`, and Stress-Intensity-Factor's is `ksi-sqr(in)`; they named non-existent keys in the generated `latexUnitTypes`.
- HeatFlux, HeatGen and FilmCoeff imperial unit names now say British thermal (IT).

## [2.5.1] - 2025-08-09

- Cleanup: Removed server-side `lib/utils/currencyUpdater.js` as browser/Vue apps use in-memory updates.

## [2.5.0] - 2025-08-09

- Currency conversions anchored to GBP:
  - Added `lib/definitions/currency.js` containing uppercase three-letter currency codes with ratios derived from GBP API.
  - Registered `Currency` measure and updated tests to dynamically include all currency codes.
- Automatic currency updates:
  - Added `lib/utils/currencyUpdater.js` to regenerate currency definitions from `@fawazahmed0/currency-api`.
  - Scheduler runs on initialization and daily at 4:00 AM local time.
- Documentation:
  - Added `docs/currency.md` explaining usage and initialization of the updater.

## [2.4.0] - 2025-08-09

- Modernize codebase to ES6+ (no TypeScript):
  - Converted core `lib/index.js` to class syntax and strict equality.
  - Added "use strict" and minor ES6 cleanups across all `lib/definitions/*`.
  - Normalized decimals in definitions where appropriate.
- Comprehensive test updates and additions:
  - Fixed outdated tests, added dedicated measure tests, and expanded possibilities coverage.
  - Audited and corrected several measure definition factors to match standards (density, thermal-conductivity, thermal-expansion, Stefan-Boltzmann, stress-intensity-factor).
- Tooling and CI:
  - Added ESLint + Prettier configuration (no TypeScript).
  - Added GitHub Actions workflow to run lint and tests on push/PR.
- Bumped version to 2.4.0.


