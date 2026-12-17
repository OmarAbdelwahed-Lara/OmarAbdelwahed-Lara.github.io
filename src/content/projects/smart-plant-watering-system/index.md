---
title: Smart Plant Watering System
summary: An automated system that monitors soil moisture and waters a plant on its own, built around an Arduino Uno, Grove hardware and a MOSFET-switched pump.
type: university
group: mechatronics
status: Completed
categories: [Mechatronics, Experimental]
tools: [Arduino Uno, Grove hardware, MOSFET circuit, Embedded programming]
completed: "2021–2022"
course: ""
team: ""
myContribution: []
teamContribution: []
highlight: "Arduino + sensors"
writeupPending: false
downloads: []
featured: false
order: 21
---

## Overview

A working prototype that reads soil moisture, decides when a plant needs water, and switches a pump on through a MOSFET circuit without anyone stepping in. The project combined sensors, switching electronics and embedded programming to solve an everyday problem.

<!-- TO ADD (this note is not shown on the website):
Was this a university course project (which course?) or a personal/school project? Team or individual? Add a photo of the prototype as the cover image.
-->

## Engineering problem

Plants are watered on a schedule rather than when they actually need it, which wastes water or lets soil dry out. The goal was a system that waters based on a measured condition instead of a person's routine.

## Approach

- Measured soil moisture with a sensor connected through a Grove board to an Arduino Uno.
- Used a MOSFET switching circuit so the low-power microcontroller could drive the higher-current pump.
- Programmed the microcontroller to read the sensor, decide when to water, and drive the pump.
- Assembled and wired the prototype, then tested it end to end.

<!-- TO ADD (this note is not shown on the website):
The moisture threshold you used, how the pump was sized or chosen, and a wiring diagram or photo.
-->

## Result

A working prototype that watered automatically based on soil moisture. Reviewing it afterwards pointed to safer wiring and tidier cable management as the next improvements.

