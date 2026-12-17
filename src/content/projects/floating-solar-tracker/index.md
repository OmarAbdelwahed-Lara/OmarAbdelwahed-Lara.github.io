---
title: Floating Sun-Tracking Solar Panel
summary: An Arduino-controlled, IoT-monitored solar panel on a 3D-printed floating base, designed as an off-grid power source for fishermen in a coastal Sri Lankan village.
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
  - Wrote the project reflection and helped finalize the report.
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

Fishermen in Weligama, Sri Lanka, often rely on small diesel generators to keep phones, GPS units and radios charged at sea. Our team set out to build a compact solar panel that **floats**, **follows the sun on two axes**, and can be **monitored remotely** over Wi-Fi.

![Final CAD assembly: panel on a two-axis mount, central frustum, and a base sitting on rows of spherical floats](./cad-render.jpg)

## How it works

- **Sensing:** four light-dependent resistors (LDRs), one per side, set up as voltage dividers.
- **Control:** an Arduino MKR WiFi 1010 compares opposite LDRs and drives two servos to tilt and rotate the panel toward the brighter side.
- **Power:** the panel charges a lithium-ion battery through a solar charging module, with a buck converter protecting the low-voltage parts.
- **Monitoring:** an Arduino IoT Cloud dashboard on a tablet shows live LDR readings and servo angles.
- **Floating:** an egg-carton-style base of hollow spherical floats, with a central frustum that routes and protects the wiring.

![Electronics bench test with the charging module, buck converter and Arduino](./breadboard.jpg)

## Design calculations

I worked on the hand calculations with one teammate. The main checks were:

| Check | What we estimated |
|---|---|
| Daily energy use | ~54.4 Wh/day across servos, controller, sensors and charging modules |
| Battery size | ~14.7 Ah at 3.7 V, ~17.6 Ah with a 20% margin |
| Buoyancy | ~49.6 N from 9 floats, against an estimated system weight of ~11.2 N |
| Wind load | ~7.1 N on the panel at 8 m/s |
| Base plate bending | factor of safety ~28 for PLA under the static load |

$$
F_b = \rho_{water}\, V_{submerged}\, g
$$

## Simulation

We ran static and thermal studies on the final model in SolidWorks. A 5 N side load, standing in for a wave, produced very little displacement. A top-down load gave a maximum displacement under 1.3 mm, concentrated at the base of the cone. A thermal study at 35 °C, slightly above Weligama's typical peak, showed no hot spots.

![Static study with a lateral 5 N load on the fixed float base](./fea-side-load.jpg)

![Thermal study of the final model](./thermal.jpg)

## Building and testing

The design changed a lot once we started building:

- **Panel mount:** a round shaft didn't hold the panel rigidly, so we switched to a force-fit triangular bracket on a U-shaped holder.
- **Base size:** the planned base didn't fit the 210 × 210 mm print bed, so we shrank it to 200 × 200 mm and resized the floats.
- **Resistors:** the 10 kΩ values from simulation didn't work on real hardware. After trying 470 Ω, we settled on 1 kΩ for stable readings.

![Float test in a water tank](./float-test.jpg)

![Bench testing the assembled prototype with the IoT dashboard on a tablet](./bench-test.jpg)

## Results

We were honest in the final report: the prototype met some goals and missed others.

**Worked**
- The solar panel charged the battery through the charging module.
- The IoT dashboard showed live light readings and servo angles over Wi-Fi.
- The structure handled the loads we calculated.

**Didn't work**
- The servos did not reliably follow the LDR readings, so the panel didn't track on its own in final testing.
- The base floated but rocked and wasn't stable enough for rough water. Shrinking it to fit the printer made this worse.
- We went $67.35 over budget, and $64.19 went on parts we ended up not using.

## What I learned

- **Design for the machine you have.** Printer bed size quietly drove our stability problem.
- **Simulation is a starting point.** TinkerCAD suggested resistor values that didn't work on real parts.
- **Keep requirements alive.** We calculated a minimum tracking angle early and then lost track of it during the build.
- **Mix the best ideas.** Our final design combined features from several team concepts, and it was stronger for it.

Next time I'd test stability on a cheap float mock-up before printing the full base.
