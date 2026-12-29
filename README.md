convert-units
=============

[![Build Status](https://travis-ci.org/ben-ng/convert-units.png)](https://travis-ci.org/ben-ng/convert-units) [![Downloads](https://img.shields.io/npm/dm/convert-units.svg)](https://www.npmjs.com/package/convert-units)

A handy utility for converting between quantities in different units.

Installation
-----

```
npm install convert-units --save
```

Usage
-----

`convert-units` has a simple chained API that is easy to read.

Here's how you move between the metric units for volume:

```js
var convert = require('convert-units')

convert(1).from('l').to('ml')
// 1000
```

Jump from imperial to metric units the same way:

```js
convert(1).from('lb').to('kg')
// 0.4536... (tested to 4 significant figures)
```

Just be careful not to ask for an impossible conversion:

```js
convert(1).from('oz').to('fl-oz')
// throws -- you can't go from mass to volume!
```

You can ask `convert-units` to select the best unit for you. You can also optionally explicitly exclude orders of magnitude or specify a cut off number for selecting the best representation.
```js
convert(12000).from('mm').toBest()
// 12 Meters (the smallest unit with a value above 1)

convert(12000).from('mm').toBest({ exclude: ['m'] })
// 1200 Centimeters (the smallest unit excluding meters)

convert(900).from('mm').toBest({ cutOffNumber: 10 });
// 900 Centimeters (the smallest unit with a value equal to or above 10)

convert(1000).from('mm').toBest({ cutOffNumber: 10 })
// 10 Meters (the smallest unit with a value equal to or above 10)
```

You can get a list of the measurement types supported with `.measures`

```js
convert().measures()
// [ 'length', 'mass', 'volume' ]
```

If you ever want to know the possible conversions for a unit, just use `.possibilities`

```js
convert().from('l').possibilities()
// [ 'ml', 'l', 'tsp', 'Tbs', 'fl-oz', 'cup', 'pnt', 'qt', 'gal' ]

convert().from('kg').possibilities()
// [ 'mcg', 'mg', 'g', 'kg', 'oz', 'lb' ]
```

You can also get the possible conversions for a measure:
```js
convert().possibilities('mass')
// [ 'mcg', 'mg', 'g', 'kg', 'oz', 'lb', 'mt', 't' ]
```

You can also get the all the available units:
```js
convert().possibilities()
// [ 'mm', 'cm', 'm', 'in', 'ft-us', 'ft', 'mi', 'mcg', 'mg', 'g', 'kg', 'oz', 'lb', 'mt', 't', 'ml', 'l', 'tsp', 'Tbs', 'fl-oz', 'cup', 'pnt', 'qt', 'gal', 'ea', 'dz' ];
```

To get a detailed description of a unit, use `describe`

```js
convert().describe('kg')
/*
  {
    abbr: 'kg'
  , measure: 'mass'
  , system: 'metric'
  , singular: 'Kilogram'
  , plural: 'Kilograms'
  }
*/
```

To get detailed descriptions of all units, use `list`.

```js
convert().list()
/*
  [{
    abbr: 'kg'
  , measure: 'mass'
  , system: 'metric'
  , singular: 'Kilogram'
  , plural: 'Kilograms'
  }, ...]
*/
```

You can also get detailed descriptions of all units for a measure:

```js
convert().list('mass')
/*
  [{
    abbr: 'kg'
  , measure: 'mass'
  , system: 'metric'
  , singular: 'Kilogram'
  , plural: 'Kilograms'
  }, ...]
*/
```

Supported Units
---------------
### Length
* mm
* cm
* m
* in
* ft-us
* ft
* mi

### Area
* mm2
* cm2
* m2
* ha
* km2
* in2
* ft2
* ac
* mi2

### Mass
* mcg
* mg
* g
* kg
* oz
* lb
* mt
* t

### Volume
* mm3
* cm3
* ml
* l
* kl
* m3
* km3
* tsp
* Tbs
* in3
* fl-oz
* cup
* pnt
* qt
* gal
* ft3
* yd3

### Volume Flow Rate
* mm3/s
* cm3/s
* ml/s
* cl/s
* dl/s
* l/s
* l/min
* l/h
* kl/s
* kl/min
* kl/h
* m3/s
* m3/min
* m3/h
* km3/s
* tsp/s
* Tbs/s
* in3/s
* in3/min
* in3/h
* fl-oz/s
* fl-oz/min
* fl-oz/h
* cup/s
* pnt/s
* pnt/min
* pnt/h
* qt/s
* gal/s
* gal/min
* gal/h
* ft3/s
* ft3/min
* ft3/h
* yd3/s
* yd3/min
* yd3/h'

### Temperature
* C
* F
* K
* R

### Time
* ns
* mu
* ms
* s
* min
* h
* d
* week
* month
* year

### Frequency
* Hz
* mHz
* kHz
* MHz
* GHz
* THz
* rpm
* deg/s
* rad/s

### Speed
* m/s
* km/h
* m/h
* knot
* ft/s

### Pressure
* Pa
* hPa
* kPa
* MPa
* bar
* torr
* psi
* ksi

### Digital
* b
* Kb
* Mb
* Gb
* Tb
* B
* KB
* MB
* GB
* TB

### Illuminance
* lx
* ft-cd

### Parts-Per
* ppm
* ppb
* ppt
* ppq

### Voltage
* V
* mV
* kV

### Current
* A
* mA
* kA

### Power
* W
* mW
* kW
* MW
* GW

### Apparent Power
* VA
* mVA
* kVA
* MVA
* GVA

### Reactive Power
* VAR
* mVAR
* kVAR
* MVAR
* GVAR

### Energy
* Wh
* mWh
* kWh
* MWh
* GWh
* J
* kJ

### Reactive Energy
* VARh
* mVARh
* kVARh
* MVARh
* GVARh

### Temperature difference

`Temperature` converts points on a scale, so it adds the Celsius and Fahrenheit offsets. A change in
temperature converts by scale only, so it is its own measure, `Temperature-difference` (SI base `K`):

```js
convert(10).from('C', 'Temperature-difference').to('K', 'Temperature-difference') // 10
convert(18).from('F', 'Temperature-difference').to('K', 'Temperature-difference') // 10
convert(9).from('R', 'Temperature-difference').to('K', 'Temperature-difference') // 5
convert(0).from('C', 'Temperature').to('K', 'Temperature') // 273.15 (a point, not a change)
```

Units: `K` = 1 K, `C` = 1 K, `F` = 5/9 K, `R` = 5/9 K (NIST SP 811 (2008) 4.2.1.1 and Appendix B.8).
They use the same abbreviations as `Temperature`, so `K`, `C`, `F` and `R` are shared and need the
measure (see below).

### Resistance per length
A conductor's series resistance or reactance per unit length, as line and cable data give it
(SI base `Ω/m`):
* Ω/m
* mΩ/m
* μΩ/m
* Ω/km
* Ω/ft
* Ω/kft
* Ω/mi

```js
convert(0.32).from('Ω/km').to('Ω/m') // 0.00032
```

### Linear density
Mass per unit length of a belt, chain, cable or bar (SI base `kg/m`):
* kg/m
* g/m
* kg/km
* lb/ft
* lb/in
* lb/yd

### Root pressure
The square root of a pressure, the unit of the elastic coefficient in contact (Hertz) stress
(ISO 6336 Z_E, AGMA C_p), SI base `sqrt(Pa)`:
* sqrt(Pa)
* sqrt(kPa)
* sqrt(MPa)
* sqrt(GPa)
* sqrt(psi)
* sqrt(ksi)

```js
convert(2300).from('sqrt(psi)').to('sqrt(MPa)') // 190.98, AGMA's steel-on-steel value
```

### Linear power
Power per unit length, such as a fuel rod's linear heat rate q' (SI base `W/m`):
* W/m
* W/cm
* kW/m
* MW/m
* Btu/hr/ft
* kW/ft

```js
convert(20).from('kW/m').to('W/cm') // 200
```

### Moment per length
A moment per unit length, such as a plate's bending moment resultant Mx (SI base `N*m/m`). It
does not convert into Force, although the dimensions agree:
* N*m/m
* N*mm/mm
* kN*m/m
* MN*m/m
* lbf*in/in
* lbf*ft/ft
* kip*in/in
* kip*ft/ft

```js
convert(25).from('kN*m/m').to('N*mm/mm') // 25000
```

### Warping constant
The warping constant Iw (Cw) of an open thin-walled section (SI base `m6`):
* m6
* cm6
* mm6
* in6
* ft6

```js
convert(1).from('in6').to('cm6') // 268.535...
```

### Bimoment
The bimoment of a member with restrained warping (SI base `N*m2`):
* N*m2
* N*mm2
* kN*cm2
* kN*m2
* MN*m2
* lbf*in2
* lbf*ft2
* kip*in2
* kip*ft2

```js
convert(2.5).from('kN*m2').to('N*m2') // 2500
```

### Rate of twist
The angle a member twists through per unit length (SI base `rad/m`):
* rad/m
* rad/mm
* deg/m
* rad/in
* rad/ft
* deg/in
* deg/ft

```js
convert(1).from('rad/m').to('deg/m') // 57.2957...
```

### Damping coefficient
The force per unit speed of a dashpot (SI base `N*s/m`):
* N*s/m
* N*s/mm
* kN*s/m
* MN*s/m
* lbf*s/in
* lbf*s/ft
* kip*s/in
* kip*s/ft

```js
convert(12).from('kN*s/m').to('N*s/mm') // 12
```

### Rotational damping
The moment per unit angular speed of a rotational dashpot (SI base `N*m*s/rad`):
* N*m*s/rad
* kN*m*s/rad
* MN*m*s/rad
* lbf*in*s/rad
* lbf*ft*s/rad
* kip*in*s/rad
* kip*ft*s/rad

```js
convert(1).from('lbf*ft*s/rad').to('N*m*s/rad') // 1.3558...
```

### Angular velocity
An angular velocity (SI base `radps`, rad/s). `rad/s`, `deg/s` and `rpm` are units of Frequency, whose base is Hz, so these have abbreviations of their own:
* radps
* degps
* rev/min

```js
convert(60).from('rev/min').to('radps') // 6.2831...
```

### Strain rate
A strain per unit time, such as a creep rate (SI base `1/s`):
* 1/s
* 1/min
* 1/h

```js
convert(3.6).from('1/h').to('1/s') // 0.001
```

### Molar energy
An energy per amount of substance, such as an activation energy (SI base `J/mol`):
* J/mol
* kJ/mol

```js
convert(300).from('kJ/mol').to('J/mol') // 300000
```

### Specific energy
An energy per unit mass, such as a latent heat (SI base `J/kg`):
* J/kg
* kJ/kg
* Btu/lb

```js
convert(1).from('Btu/lb').to('J/kg') // 2326
```

### Shared abbreviations

A unit is identified by its measure and its abbreviation. A few abbreviations belong to more than
one measure because the quantities have the same dimension: `N/m`, `N/mm`, `kN/m`, `lbf/in` and
`lbf/ft` are in both `LineLoad` and `Stiffness`, and `K`, `C`, `F` and `R` are in both `Temperature`
and `Temperature-difference` (see `scripts/sharedAbbreviations.js`). Pass the
measure as the second argument of `from` and `to`:

```js
convert(1).from('lbf/in', 'Stiffness').to('N/m', 'Stiffness') // 175.126835...
convert(1).from('kip/ft', 'LineLoad').to('lbf/ft', 'LineLoad') // 1000
convert().describe('N/m', 'Stiffness') // { abbr: 'N/m', measure: 'Stiffness', ... }
```

If `to` has no measure it is looked up in the measure of `from`, so `convert(1).from('lbf/in',
'Stiffness').to('N/m')` converts stiffness. Calling a shared abbreviation with no measure and no
`from` to resolve it throws `Ambiguous unit N/m: it belongs to the measures LineLoad, Stiffness...`;
it never picks one. Every other abbreviation works with or without the measure, as before.

### Want More?

Adding new measurement sets is easy. Take a look at [`lib/definitions`](https://github.com/ben-ng/convert-units/tree/master/lib/definitions) to see how it's done.

### Checked against pint

Every physical unit is checked against [pint](https://github.com/hgrecco/pint) to a relative error of 1e-12, for every pair of units in its measure. `pint-check/unit-map.json` gives each unit's pint spelling, or a reason it is excluded. `test/pint.js` fails for any unit that has neither, so a new unit has to be added there too.

After changing the map, regenerate the reference with pint (version pinned in `pint-check/requirements.txt`) and commit it:

```
pip install -r pint-check/requirements.txt
npm run pint:gen
```

CI regenerates it and fails if the committed `pint-check/reference.json` differs.

License
-------
Copyright (c) 2013-2017 Ben Ng and Contributors, http://benng.me

Permission is hereby granted, free of charge, to any person
obtaining a copy of this software and associated documentation
files (the "Software"), to deal in the Software without
restriction, including without limitation the rights to use,
copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the
Software is furnished to do so, subject to the following
conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
OTHER DEALINGS IN THE SOFTWARE.
