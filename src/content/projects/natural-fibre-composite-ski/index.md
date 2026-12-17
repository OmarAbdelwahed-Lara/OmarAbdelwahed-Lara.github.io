---
title: Natural-Fibre Composite Ski
summary: An all-mountain ski that swaps glass and carbon fibre for flax in a bio-based epoxy around a poplar core, checked by solid FEA, a ply-by-ply Tsai-Wu shell model, lamination theory and hand calculations.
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
  - Three concept designs, each modelled in SolidWorks as a separate part per layer, plus the MATLAB stiffness, mass and cost comparison and the weighted decision matrix used to pick the final concept.
  - Final CAD of the full ski (7 layer parts, drawing, material library, rendering).
  - Finite element analysis of the full ski for three load cases, with a mesh convergence study.
  - Ply-by-ply Tsai-Wu laminate check in SolidWorks and a second check in The Laminator.
  - Validation of all FEA results against patch-load hand calculations in MATLAB.
  - Failure assessment, rider rating and the report conclusion.
teamContribution:
  - The literature review, the loads and snow model, material selection and lamina properties, and the bill of materials and cost.
cover: ./render.jpg
coverAlt: Rendering of the final ski with the PA11 topsheet, ash sidewall and base visible
writeupPending: false
downloads: []
featured: true
order: 2
---

## The goal

Most skis get their stiffness from glass or carbon fibre. Our team designed an all-mountain ski for an 80 kg intermediate rider that uses **flax fibre in a bio-based epoxy** around a **poplar wood core** instead. The final design is about **80% natural material by mass**.

I designed and compared the three concepts, then owned the final design and the whole analysis side of the project: CAD, FEA, laminate failure checks and validation.

## Three concepts, one winner

I developed three concepts that share the same outer shape, so only the inside of the ski changes. Each one was built in SolidWorks as an assembly with one part per layer, and I wrote a MATLAB script that worked out the stiffness, mass and material cost of each from the rule of mixtures, lamination theory and beam theory at the waist.

![Cross-sections of the three concepts at the waist, with SolidWorks section views](./concepts.png)

| | Full natural | Flax–carbon hybrid | Basalt–flax cap |
|---|---|---|---|
| Core | Poplar | Paulownia + carbon strips | Bamboo–paulownia |
| Bending stiffness EI | 304 N·m² | **346 N·m²** | 262 N·m² |
| Torsional stiffness GJ | 179 N·m² | 154 N·m² | **237 N·m²** |
| Mass per ski | 1.58 kg | **1.39 kg** | 1.58 kg |
| Natural content | **80%** | 75% | 57% |
| Decision matrix (out of 500) | **456** | 394 | 413 |

The full natural concept won the weighted decision matrix and stayed first when I changed the weights (equal weights, or no weight on sustainability at all). As a check, the masses from the CAD part volumes matched my hand calculations within 0.3%.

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

I modelled the ski as **seven separate layer parts** in SolidWorks, each with its own material from a custom material library. I also split out a 100 mm binding area so the rider's load could be applied over a realistic patch.

![Final drawing with Section A-A showing the layer stack at the boot](./drawing.png)

## Three ways to check the same ski

**1. Full solid model (SolidWorks Simulation).** All seven layers bonded together, sitting on an elastic "snow" foundation, under three load cases:

| Load case | Load | Max stress | Max deflection | Min factor of safety |
|---|---|---|---|---|
| Carved turn | 1091 N | 74.1 MPa (fine mesh) | 0.371 mm | – |
| Hard landing (5.3 body weights) | 4159 N | 260.6 MPa | 1.413 mm | 3.58 (~3.3 mesh-corrected) |
| Carved turn + edging torque | 1091 N + 48.8 N·m | 106.9 MPa | 0.948 mm | 8.1 |

A mesh study showed the results converged: going from the medium to the fine mesh changed deflection by 0.5% and peak stress by 0.7%.

![Bending stress along the ski in a carved turn](./lc2-bending.jpg)

**2. Ply-by-ply composite shell (Tsai-Wu).** Von Mises doesn't work for flax or wood, because they're much weaker across the grain than along it. So I built a second model as a composite shell with the real layup and checked every ply with the Tsai-Wu criterion. The weakest point in a hard landing is the **top of the poplar core under the binding, with a factor of safety of 2.85**, followed by the top 0° flax ply at 3.01.

![Tsai-Wu factor of safety, worst ply, in a hard landing](./tsai-wu-fos.jpg)

**3. Classical lamination theory (The Laminator).** I ran an independent check using the same plies and loads. It gave a minimum Tsai-Wu factor of 2.72, in the same place.

## Validating against hand calculations

I redid the beam-on-elastic-foundation hand calculation with the load spread over the binding area instead of a single point, and compared everything in MATLAB.

| Quantity | Hand calc | Software | Difference |
|---|---|---|---|
| Carved-turn deflection | 0.370 mm | 0.371 mm | +0.4% |
| Hard-landing deflection | 1.409 mm | 1.413 mm | +0.3% |
| Steel edge stress | 76.3 MPa | 74.1 MPa | −2.9% |
| Core factor of safety | 2.71 | 2.72 (Laminator) / 2.85 (SolidWorks) | 0–5% |

All three methods agreed within about 5%. Spreading the load also showed that the earlier point-load estimate had overpredicted the peak moment by 1.76×, so it was conservative.

![Bending moment under the boot: point load vs. spread binding load](./point-vs-patch.png)

## Result

- The lowest factor of safety in the worst case (hard landing) is **2.7 to 2.85**, at the top of the poplar core.
- On soft spring snow, the worst snow condition, it drops to about **1.6**, still above the 1.5 target.
- The ski is rated for riders up to 80 kg on all-mountain terrain.

## Limits, and what's next

All loads were static, so impact and fatigue weren't modelled. The flax strengths were literature averages, not tests of our actual laminate, and cold and moisture weren't included. The next steps would be coupon tests of the laminate, fatigue and impact analysis, and a flex test of a prototype.

## What I learned

- **Pick the right failure criterion.** Von Mises looked fine but was the wrong tool for wood and flax. Tsai-Wu found the real weak point.
- **Never trust one model.** Three independent methods that agree within 5% are far more convincing than one colourful plot.
- **Model the load the way it really acts.** Spreading the boot load over the binding changed the peak moment by almost half.
