---
title: Lightweight Structural Bracket Optimization
summary: Design of a mechanical mounting bracket, using finite element analysis to reduce mass while maintaining an appropriate factor of safety.
type: independent
group: planned
hidden: true
status: Planned
categories: [CAD, FEA, Mechanical Design]
tools: [SolidWorks, SolidWorks Simulation]
completed: ""
team: Individual
writeupPending: false
downloads: []
order: 2
---

## Overview

Brackets are everywhere in vehicles and machinery, and excess mass in them adds up. This project will take a simple mounting bracket from an initial design to a lighter version that still meets a defined factor of safety.

## Objectives

- Define a realistic load case, mounting arrangement and material.
- Analyse the baseline design with FEA and confirm it against a hand calculation.
- Reduce mass through geometry changes while keeping stress below the allowable limit.
- Consider how each design would actually be manufactured.

## Planned approach

1. **Requirements.** Loads, constraints, material, minimum factor of safety and manufacturing method.
2. **Baseline design and hand calculation.** Estimate bending stress at the critical section.
3. **FEA.** Static stress analysis with a mesh-convergence check at stress concentrations.
4. **Iteration.** Remove material from low-stress regions, add ribs or fillets where needed, and re-analyse.
5. **Comparison.** Mass, maximum stress, deflection and factor of safety for each version.

$$
\sigma = \frac{M c}{I}, \qquad n = \frac{S_y}{\sigma_{max}}
$$

## Planned deliverables

- Baseline and optimized CAD models with drawings
- Stress and displacement plots
- Mass and factor-of-safety comparison
- Short technical report

## Results

No results yet. This section will be filled in as the work is completed.
