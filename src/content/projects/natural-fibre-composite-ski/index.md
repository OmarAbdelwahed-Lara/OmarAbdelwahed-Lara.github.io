---
title: Natural-Fibre Composite Ski
summary: An all-mountain ski made with flax fibre and a poplar core instead of glass or carbon. I checked it with FEA, a ply-by-ply Tsai-Wu model, lamination theory and hand calculations.
type: university
group: mech-design
status: Completed
categories: [CAD, FEA, Mechanical Design]
tools: [SolidWorks, SolidWorks Simulation, SolidWorks Composites, SOLIDWORKS Visualize, The Laminator, MATLAB]
completed: "December 2026"
course: "MECH 4301, Composites"
team: "Team of 5"
highlight: "~80% natural materials"
myContribution:
  - Three concepts in SolidWorks, the MATLAB comparison and the decision matrix that picked the final one.
  - Final CAD of the ski (7 layer parts, drawing, material library, rendering).
  - FEA for three load cases, with a mesh convergence study.
  - Ply-by-ply Tsai-Wu check in SolidWorks and a second check in The Laminator.
  - Checking all FEA results against hand calculations in MATLAB.
  - Failure assessment, rider rating and the report conclusion.
teamContribution:
  - Literature review, loads and snow model, material selection and properties, and the bill of materials and cost.
cover: ./render.jpg
coverAlt: Rendering of the final ski with the PA11 topsheet, ash sidewall and base visible
writeupPending: false
downloads: []
featured: true
order: 2
---

## The goal

Most skis get their stiffness from glass or carbon fibre. Our team designed an all-mountain ski for an 80 kg intermediate rider using flax fibre in a bio-based epoxy around a poplar wood core instead. It ended up about 80% natural material by weight.

I came up with and compared the three concepts, then did the final design and all of the analysis: CAD, FEA, laminate failure checks and checking the results by hand.

## Three concepts

All three concepts have the same outside shape, so only the inside changes. I built each one in SolidWorks with one part per layer, and wrote a MATLAB script to work out the stiffness, weight and material cost of each.

![Cross-sections of the three concepts at the waist, with SolidWorks section views](./concepts.png)

| | Full natural | Flax–carbon hybrid | Basalt–flax cap |
|---|---|---|---|
| Core | Poplar | Paulownia + carbon strips | Bamboo–paulownia |
| Bending stiffness EI | 304 N·m² | **346 N·m²** | 262 N·m² |
| Torsional stiffness GJ | 179 N·m² | 154 N·m² | **237 N·m²** |
| Mass per ski | 1.58 kg | **1.39 kg** | 1.58 kg |
| Natural content | **80%** | 75% | 57% |
| Decision matrix (out of 500) | **456** | 394 | 413 |

The full natural concept won, and it stayed on top even when I changed the weights (equal weights, or ignoring sustainability completely). The weights from CAD matched my hand calculations within 0.3%.

## The design

| | |
|---|---|
| Length | 1750 mm |
| Tip / waist / tail | 130 / 89 / 115 mm |
| Sidecut radius | 15.2 m |
| Thickness under foot | 16.0 mm |
| Layup | flax/bio-epoxy [0/+45/−45] faces, poplar core, ash sidewalls |
| Base and edges | UHMWPE base, steel edges, bio-PA11 topsheet |
| Mass | 1.58 kg per ski |

I modelled the ski as seven separate layers in SolidWorks, each with its own material. I also split out a 100 mm area under the binding so the rider's weight could be spread out realistically.

![Final drawing with Section A-A showing the layer stack at the boot](./drawing.png)

## Checking it three ways

**1. Solid model in SolidWorks Simulation.** All seven layers bonded together on an elastic "snow" base, under three load cases:

| Load case | Load | Max stress | Max deflection | Min factor of safety |
|---|---|---|---|---|
| Carved turn | 1091 N | 74.1 MPa (fine mesh) | 0.371 mm | – |
| Hard landing (5.3 body weights) | 4159 N | 260.6 MPa | 1.413 mm | 3.58 (~3.3 mesh-corrected) |
| Carved turn + edging torque | 1091 N + 48.8 N·m | 106.9 MPa | 0.948 mm | 8.1 |

The mesh study showed the results had settled: going from the medium to the fine mesh changed deflection by 0.5% and peak stress by 0.7%.

![Bending stress along the ski in a carved turn](./lc2-bending.jpg)

**2. Ply-by-ply shell model (Tsai-Wu).** Von Mises doesn't work for flax or wood because they're much weaker across the grain than along it. So I made a second model with the real layup and checked every layer with Tsai-Wu. The weakest spot in a hard landing is the top of the poplar core under the binding, with a factor of safety of 2.85. Next is the top 0° flax layer at 3.01.

![Tsai-Wu factor of safety, worst ply, in a hard landing](./tsai-wu-fos.jpg)

**3. Lamination theory (The Laminator).** A separate check with the same layers and loads gave a minimum Tsai-Wu factor of 2.72, in the same spot.

## Checking against hand calculations

I redid the hand calculation with the boot load spread over the binding instead of at a single point, and compared everything in MATLAB.

| Quantity | Hand calc | Software | Difference |
|---|---|---|---|
| Carved-turn deflection | 0.370 mm | 0.371 mm | +0.4% |
| Hard-landing deflection | 1.409 mm | 1.413 mm | +0.3% |
| Steel edge stress | 76.3 MPa | 74.1 MPa | −2.9% |
| Core factor of safety | 2.71 | 2.72 (Laminator) / 2.85 (SolidWorks) | 0–5% |

All three methods agreed within about 5%. Spreading the load also showed my earlier point-load estimate overpredicted the peak moment by 1.76×, so it was on the safe side.

![Bending moment under the boot: point load vs. spread binding load](./point-vs-patch.png)

## Result

The lowest factor of safety in a hard landing is 2.7 to 2.85, at the top of the core. On soft spring snow, the worst case, it drops to about 1.6, still above our 1.5 target. The ski is rated for riders up to 80 kg on all-mountain terrain.

## Limits

All the loads were static, so impact and fatigue weren't modelled. The flax strengths came from the literature, not tests of our own laminate, and cold and moisture weren't included. Next steps would be testing samples of the laminate, looking at fatigue and impact, and flex-testing a prototype.

## What I learned

Von Mises looked fine but was the wrong tool for wood and flax. Tsai-Wu found the real weak point. I also learned not to trust a single model: three methods that agree are a lot more convincing than one colourful plot.
