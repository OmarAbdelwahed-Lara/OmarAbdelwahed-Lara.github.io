---
title: FPGA Sequence Memory Game
summary: An interactive memory game on a DE10-Lite FPGA board, written in Verilog, that shows a sequence on LEDs and scores the player's attempt to repeat it.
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

A hardware game that shows a sequence on LEDs and challenges the player to repeat it, keeping score as they go. It's further from mechanical engineering than my other projects, but it gave me a solid base in the digital logic behind most modern control systems.

## How it was built

- **Hardware:** Intel DE10-Lite FPGA board, using its LEDs for the sequence and its switches and buttons for input.
- **Logic:** written in **Verilog** in **Intel Quartus**, combining combinational logic (checking inputs) with sequential logic (stepping through the sequence and tracking score).
- **Testing:** debugged on the board until the sequence display, input checking and scoring worked together.

<!-- TO ADD (this note is not shown on the website):
Course and date, a photo of the board running the game, and a block diagram of the logic.
-->
