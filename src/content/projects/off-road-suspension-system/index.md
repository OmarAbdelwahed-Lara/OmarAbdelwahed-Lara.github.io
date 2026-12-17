---
title: Off-Road Vehicle Suspension System
summary: Design of a suspension assembly for a utility vehicle, investigating mechanical loads, suspension travel, vibration and component performance.
type: independent
group: planned
hidden: true
status: Planned
categories: [CAD, FEA, Mechanical Design, MATLAB]
tools: [SolidWorks, MATLAB]
completed: ""
team: Individual
writeupPending: false
downloads: []
order: 4
---

## Overview

Utility and military vehicles depend on suspension that survives rough terrain and heavy loads. This project will develop a suspension assembly for a small utility vehicle and analyse how it carries load and responds to bumps.

## Objectives

- Define vehicle mass, wheel loads and required suspension travel.
- Design the suspension geometry and key components in SolidWorks.
- Model the ride response to road inputs in MATLAB.
- Check critical components (such as control arms) with FEA.

## Planned approach

1. **Requirements.** Vehicle parameters, load cases (static, bump, braking, cornering) and travel targets.
2. **Geometry.** Suspension layout, motion study through full travel.
3. **Ride model.** A quarter-car model to study spring and damper selection:

$$
m_s\ddot{z}_s + c(\dot{z}_s - \dot{z}_u) + k_s(z_s - z_u) = 0
$$

4. **Component analysis.** FEA on the most heavily loaded parts.
5. **Review.** Assess manufacturability and maintenance access.

## Planned deliverables

- Assembly model and motion study
- MATLAB ride-response plots
- Component stress results
- Technical report

## Results

No results yet. This section will be filled in as the work is completed.
