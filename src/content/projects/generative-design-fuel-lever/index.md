---
title: Fuel Nozzle Lever Optimization
summary: Modelled a fuel nozzle lever in SolidWorks, then used Fusion 360 generative design to find lighter versions in three aluminium alloys.
type: university
group: mech-design
status: Completed
categories: [CAD, FEA, Mechanical Design]
tools: [SolidWorks, Autodesk Fusion 360 (Generative Design)]
completed: "March 2025"
course: "MECH 3401, Mini Design Project 2"
team: Individual
myContribution:
  - Built the starting model, set up the generative study, ran it and compared the outcomes.
cover: ./setup.jpg
coverAlt: Fusion 360 generative design setup showing preserve geometry, loads and a generated lever shape
writeupPending: false
downloads: []
featured: true
order: 3
---

## The brief

Redesign the lever on a fuel nozzle (the part you squeeze to open the valve) so it's light, strong enough, and can actually be made.

## Setup

1. Modelled the original lever in SolidWorks from the given sketches and dimensions, then brought it into Fusion 360.
2. Marked the areas the software had to keep (pivot hole, grip, valve slots) and the areas it had to stay out of (clearance around the pivot and linkage). These overlapped at first and took a few tries to fix.
3. Put a squeeze load on the handle, held it at the pivot, and set a target safety factor of 2.0.
4. Tried three aluminium alloys: 7075 (strong for its weight), A356-T6 (for casting) and AlSi10Mg (for 3D printing metal).

![Loads and constraints on the preserve geometry](./constraints.jpg)

## Outcomes

Fusion 360 gave several designs. Two stood out:

- **Outcome 2:** A356-T6, shaped to be cast.
- **Outcome 3:** AlSi10Mg with no manufacturing limits, the kind of shape you'd 3D print.

Both were well above the 2.0 safety factor in simulation, and Outcome 3 was slightly lighter with less stress and displacement. These are simulation results only. Neither lever was made or tested.

![Outcome 2, cast A356-T6](./outcome-2.jpg)

![Outcome 3, AlSi10Mg](./outcome-3.jpg)

<!-- TO ADD (this note is not shown on the website):
Re-check the units, loads and reported mass (4.3–4.4 kg) and safety factors (336 / 625) in the original Fusion study before publishing exact numbers. They look unusually high for a fuel nozzle lever.
-->

## Recommendation

I recommended Outcome 3 because it did slightly better in simulation. If the lever were going to be mass-produced by casting, Outcome 2 would make more sense.

## What I learned

Getting the setup right mattered more than the solve itself. How you plan to make the part also changes the shape you get, so material and process are part of the design. Both designs were way stronger than they needed to be, so next I'd double-check the load case and trade some of that extra strength for less weight.
