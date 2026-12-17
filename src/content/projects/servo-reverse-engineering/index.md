---
title: Reverse Engineering a Micro Servo
summary: Tore down the MG90S micro servo used in our solar tracker to understand how it works, what it costs and whether it was right for the job.
type: university
group: mech-design
status: Completed
categories: [Mechatronics, Mechanical Design]
tools: [Teardown, Bill of materials]
completed: "January 2025"
course: "MECH 3401"
team: Individual
myContribution:
  - Teardown, functional analysis, market comparison and bill of materials.
cover: ./teardown.jpg
coverAlt: MG90S servo with labelled wires, transparent gear housing, motor casing and output shaft
writeupPending: false
downloads: []
featured: false
order: 4
---

## Why this part

The MG90S servo moves the panel on our [floating sun-tracking solar panel](../floating-solar-tracker/). If it can't move the panel accurately, the whole tracker fails, so I picked it for a teardown.

## What's inside

- **Coreless DC motor:** produces the torque.
- **Metal gear train:** trades speed for torque and lasts longer than plastic gears.
- **Potentiometer:** reports the output angle back to the control board.
- **Control circuit:** reads the Arduino's signal and drives the motor to the commanded angle.
- **Three wires:** orange for signal, red for power, brown for ground.

## Key specs

| | |
|---|---|
| Voltage | 4.8–6 V |
| Stall torque | 2.0 kg·cm at 4.8 V |
| Speed | 0.11 s per 60° at 4.8 V |
| Mass | 9 g |
| Cost | ~$5.25 CAD each (4-pack $20.99) |

## Verdict

Compared with the cheaper SG90, the MG90S's metal gears make it more durable for repeated positioning. Its torque suits a small panel. I noted in the report that a heavier panel would need a stronger motor. That turned out to matter: in final testing, our servos didn't reliably follow the sensors.
