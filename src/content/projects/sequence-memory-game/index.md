---
title: FPGA Sequence Memory Game
summary: A memory game on a DE10-Lite FPGA board, written in Verilog. It flashes a sequence on LEDs and scores the player on repeating it.
type: university
group: mechatronics
status: Completed
categories: [Mechatronics]
tools: [Verilog, Intel Quartus, DE10-Lite FPGA]
completed: ""
course: ""
team: ""
highlight: "Verilog on an FPGA"
writeupPending: false
downloads: []
featured: false
order: 22
---

## Overview

A game that flashes a sequence on LEDs and has the player repeat it, keeping score. It's not really mechanical, but it taught me the digital logic that most control systems are built on.

## How it works

- **Board:** Intel DE10-Lite FPGA. The LEDs show the sequence and the switches and buttons are the input.
- **Code:** Verilog in Intel Quartus. Combinational logic checks the inputs, and sequential logic steps through the sequence and keeps score.
- **Testing:** debugged on the board until the display, input checking and scoring all worked together.

<!-- TO ADD (this note is not shown on the website):
Course and date, a photo of the board running the game, and a block diagram of the logic.
-->
