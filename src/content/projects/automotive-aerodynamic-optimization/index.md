---
title: Automotive Aerodynamic Optimization
summary: CFD study of a simplified vehicle body, investigating drag, airflow and pressure distribution, and how shape changes affect them.
type: independent
group: planned
hidden: true
status: Planned
categories: [CAD, CFD]
tools: [SolidWorks, STAR-CCM+]
completed: ""
team: Individual
writeupPending: false
downloads: []
order: 3
---

## Overview

This study will use a simplified vehicle body to explore how geometry affects aerodynamic drag. Starting from a well-documented reference shape makes it possible to check the simulation against published data before changing the design.

## Objectives

- Model a simplified vehicle body (for example, an Ahmed-type body) in SolidWorks.
- Set up an external-flow CFD simulation in STAR-CCM+.
- Compare the baseline drag coefficient with published values.
- Test shape modifications such as rear slant angle or front radius.

## Planned approach

1. **Geometry.** A parametric body so individual features can be changed.
2. **Domain and mesh.** A virtual wind tunnel with refinement around the body and wake, and a mesh-independence study.
3. **Physics.** Steady RANS turbulence modelling as a starting point.
4. **Validation.** Baseline drag compared with reference data.
5. **Design study.** Drag, pressure distribution and wake structure for each variant.

$$
C_D = \frac{F_D}{\tfrac{1}{2}\rho V^2 A_{ref}}
$$

## Planned deliverables

- Pressure and velocity visualizations
- Drag comparison across variants
- Short technical report discussing validation and limitations

## Results

No results yet. This section will be filled in as the work is completed.
