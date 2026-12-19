---
title: Floating Sun-Tracking Solar Panel
summary: A solar panel that floats, follows the sun and can be checked over Wi-Fi. Designed as off-grid power for fishermen in a coastal village in Sri Lanka.
type: university
group: mechatronics
status: Completed
categories: [Mechanical Design, Mechatronics, CAD, FEA]
tools: [SolidWorks, Arduino MKR WiFi 1010, Arduino IoT Cloud, TinkerCAD, 3D printing (PLA)]
completed: "April 2025"
course: "MECH 3401, Engineering Design"
team: "Team of 5"
myContribution:
  - Built the functional structure diagram used to compare concepts.
  - Did the design calculations (battery sizing, buoyancy, stability, structural loads) with one teammate.
  - Helped build and test the prototype, and worked on keeping the base and frustum stable.
  - Wrote the project reflection and helped finish the report.
teamContribution:
  - Float design, CAD of the U-shaped holder and shaft, Arduino code and wiring, stakeholder research.
cover: ./prototype.jpg
coverAlt: Final prototype with the solar panel on a two-axis mount above a black floating base
writeupPending: false
downloads: []
featured: true
order: 20
---

## The idea

Fishermen in Weligama, Sri Lanka, often use small diesel generators to keep their phones, GPS and radios charged at sea. Our team wanted to build a small solar panel that floats, follows the sun on two axes, and can be checked remotely over Wi-Fi.

![Final CAD assembly: panel on a two-axis mount, central frustum, and a base sitting on rows of spherical floats](./cad-render.jpg)

## How it works

- **Sensing:** four light sensors (LDRs), one on each side.
- **Control:** an Arduino MKR WiFi 1010 compares opposite sensors and turns two servos to point the panel at the brighter side.
- **Power:** the panel charges a lithium-ion battery, with a buck converter protecting the low-voltage parts.
- **Monitoring:** an Arduino IoT Cloud dashboard on a tablet shows the light readings and servo angles live.
- **Floating:** a base sitting on hollow spherical floats, with a cone in the middle that holds and protects the wiring.

![Electronics bench test with the charging module, buck converter and Arduino](./breadboard.jpg)

## Design calculations

I did the hand calculations with one teammate.

| Check | Result |
|---|---|
| Daily energy use | ~54.4 Wh/day for the servos, controller, sensors and charging |
| Battery size | ~14.7 Ah at 3.7 V, ~17.6 Ah with a 20% margin |
| Buoyancy | ~49.6 N from 9 floats, against ~11.2 N of weight |
| Wind load | ~7.1 N on the panel at 8 m/s |
| Base plate bending | factor of safety ~28 for PLA |

$$
F_b = \rho_{water}\, V_{submerged}\, g
$$

## Simulation

We ran static and thermal studies in SolidWorks. A 5 N side load, standing in for a wave, barely moved it. A load from the top moved it less than 1.3 mm, mostly at the base of the cone. A thermal study at 35 °C, a bit above Weligama's usual peak, showed no hot spots.

![Static study with a lateral 5 N load on the fixed float base](./fea-side-load.jpg)

![Thermal study of the final model](./thermal.jpg)

## Building and testing

A lot changed once we started building:

- A round shaft didn't hold the panel steady, so we switched to a triangular bracket on a U-shaped holder.
- The base didn't fit the 210 × 210 mm print bed, so we shrank it to 200 × 200 mm and resized the floats.
- The 10 kΩ resistors from our simulation didn't work on the real parts. We tried 470 Ω and ended up with 1 kΩ.

![Float test in a water tank](./float-test.jpg)

![Bench testing the assembled prototype with the IoT dashboard on a tablet](./bench-test.jpg)

## Results

Some things worked and some didn't, and we said so in the report.

**Worked**
- The panel charged the battery.
- The dashboard showed live readings over Wi-Fi.
- The structure handled the loads we calculated.

**Didn't work**
- The servos didn't reliably follow the sensors, so the panel didn't track on its own in final testing.
- The base floated but rocked too much for rough water. Shrinking it to fit the printer made that worse.
- We went $67.35 over budget, and $64.19 of that was parts we didn't end up using.

## What I learned

The printer's bed size ended up causing our stability problem, so now I think about how something will be made from the start. Simulations are a starting point, not the answer. And we calculated a minimum tracking angle early on but forgot about it during the build. Next time I'd test stability with a cheap mock-up before printing the full base.
