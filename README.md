# Curve Lab

An interactive parametric curve generator built with vanilla JavaScript and the HTML5 Canvas API. Adjust two frequency sliders to morph a circle into Lissajous curves — loops, figure-eights, and more — in real time.

## Preview
![Image](image.png)

## Features

- **Live curve rendering** — parametric equations (`x = cx + r·cos(a·t)`, `y = cy + r·sin(b·t)`) drawn point-by-point on canvas
- **Interactive controls** — sliders for the `a` and `b` frequency values, redrawing the curve instantly as you drag
- **Animated tracer** — a dot that traces the curve path live, showing how the two axes drift in and out of sync
- **Randomize** — jump to a random `a`/`b` combination with one click
- **Export** — save the current curve as a PNG image

## Tech Stack

- HTML5 (Canvas API)
- CSS3 (Flexbox)
- Vanilla JavaScript (no frameworks or libraries)
- Git for version control

## Getting Started

No build step or dependencies — just open the file:

1. Clone or download this repository
2. Open `index.html` in any modern browser

## How It Works

The curve is a Lissajous figure: `x` and `y` each oscillate independently using `cos` and `sin`, scaled by radius `r` and shifted to canvas center `(cx, cy)`. The `a` and `b` sliders control how fast each axis oscillates relative to the other — when they're equal, you get a circle; when they differ, the mismatch folds the path into loops and crossings.

## Project Structure

```
curve-lab/
├── index.html
├── style.css
├── script.js       
└── README.md
```

## Author

Dorian Kelsen