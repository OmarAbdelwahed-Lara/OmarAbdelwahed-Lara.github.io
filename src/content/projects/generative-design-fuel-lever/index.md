---
title: Fuel Nozzle Lever Optimization
summary: Modelled a fuel nozzle lever in SolidWorks, then used Fusion 360 generative design to explore lighter, manufacturable versions in three aluminium alloys.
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

Redesign the lever on a fuel nozzle, the part that opens the valve when you squeeze it, so it is **lightweight**, **strong enough**, and **manufacturable**.

## Setup

1. Modelled the starting lever in **SolidWorks** from the provided sketches and dimensions, then brought it into **Fusion 360**.
2. Defined **preserve geometry** (pivot hole, grip, valve-linkage slots) and **obstacle geometry** (clearance around the pivot and linkage). Fixing an overlap between the two took a few tries.
3. Applied a squeeze load at the handle with the reaction at the pivot, and a **safety factor target of 2.0**.
4. Compared three aluminium alloys: **7075** (strength-to-weight), **A356-T6** (casting) and **AlSi10Mg** (additive manufacturing).

![Loads and constraints on the preserve geometry](./constraints.jpg)

## Outcomes

Fusion 360 produced several designs. Two stood out:

- **Outcome 2:** A356-T6 aluminium, shaped for **casting**.
- **Outcome 3:** AlSi10Mg aluminium, generated with **unrestricted** manufacturing constraints, the kind of shape suited to additive manufacturing.

In simulation, both stayed far above the 2.0 safety factor target, and Outcome 3 had slightly lower mass, stress and displacement than Outcome 2. These are simulated results only. Neither lever was manufactured or physically tested.

![Outcome 2, cast A356-T6](./outcome-2.jpg)

![Outcome 3, AlSi10Mg](./outcome-3.jpg)

<!-- TO ADD (this note is not shown on the website):
Re-check the units, loads and reported mass (4.3–4.4 kg) and safety factors (336 / 625) in the original Fusion study before publishing exact numbers. They look unusually high for a fuel nozzle lever.
-->

## Recommendation

I recommended **Outcome 3** for its slightly lower mass, stress and displacement in simulation. **Outcome 2** is the better fit if the lever will be mass-produced by casting.

## What I learned

- Setting up preserve and obstacle geometry carefully matters more than the solve itself.
- The process you plan to use changes the shape you get, so material and process are design decisions.
- Both outcomes were far stronger than needed in simulation. A next step would be to re-check the load case and run a tighter study that trades some of that margin for less mass.
