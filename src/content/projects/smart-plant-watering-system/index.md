---
title: Smart Plant Watering System
summary: Waters a plant on its own when the soil gets dry. Built with an Arduino Uno, Grove hardware and a pump switched by a MOSFET.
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

People usually water plants on a schedule, not when the plant actually needs it, so the soil either gets too wet or dries out. This prototype measures soil moisture and turns on a pump by itself when the plant needs water.

<!-- TO ADD (this note is not shown on the website):
Was this a university course project (which course?) or a personal/school project? Team or individual? Add a photo of the prototype as the cover image.
-->

## How it works

- A moisture sensor connects to an Arduino Uno through a Grove board.
- The Arduino can't power the pump directly, so a MOSFET circuit switches it on.
- The code reads the sensor, decides when to water, and runs the pump.
- The prototype was wired up and tested start to finish.

<!-- TO ADD (this note is not shown on the website):
The moisture threshold you used, how the pump was sized or chosen, and a wiring diagram or photo.
-->

## Result

It worked: the plant got watered automatically based on the soil moisture. If I did it again, I'd make the wiring safer and tidy up the cables.
