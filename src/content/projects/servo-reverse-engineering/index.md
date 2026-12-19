---
title: Reverse Engineering a Micro Servo
summary: Took apart the MG90S servo from our solar tracker to see how it works, what it costs, and whether it was the right part for the job.
type: university
group: mech-design
status: Completed
categories: [Mechatronics, Mechanical Design]
tools: [Teardown, Bill of materials]
completed: "January 2025"
course: "MECH 3401"
team: Individual
myContribution:
  - Teardown, how it works, comparison with other servos, and bill of materials.
cover: ./teardown.jpg
coverAlt: MG90S servo with labelled wires, transparent gear housing, motor casing and output shaft
writeupPending: false
downloads: []
featured: false
order: 5
---

## Why this part

The MG90S servo moves the panel on our [floating sun-tracking solar panel](../floating-solar-tracker/). If it can't move the panel accurately, the tracker doesn't work, so I picked it to take apart.

## What's inside

- **Coreless DC motor** that makes the torque.
- **Metal gears** that trade speed for torque and last longer than plastic ones.
- **Potentiometer** that tells the control board what angle the output is at.
- **Control circuit** that reads the Arduino's signal and turns the motor to that angle.
- **Three wires:** orange is signal, red is power, brown is ground.

## Specs

| | |
|---|---|
| Voltage | 4.8–6 V |
| Stall torque | 2.0 kg·cm at 4.8 V |
| Speed | 0.11 s per 60° at 4.8 V |
| Mass | 9 g |
| Cost | ~$5.25 CAD each (4-pack $20.99) |

## Verdict

The metal gears make it more durable than the cheaper SG90 for moving back and forth all day, and the torque is fine for a small panel. I wrote in my report that a heavier panel would need a stronger motor. That ended up mattering: in final testing, our servos didn't reliably follow the sensors.
