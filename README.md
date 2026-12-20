# Elastic Surface

**“Elastic World” — A Mouse-Driven Elastic Interface**

**Prompt:**
Create a minimal, mouse-driven website that behaves like a **stretchable, elastic surface**.
The interface should feel as if it is made from **soft rubber or flexible fabric**, reacting physically to the user’s cursor.

This is not a decorative animation — it is a **tactile system** where every movement applies force, tension, and release.

---

### Core Rules

* No scrolling
* No timelines
* No predefined animations
* All motion is generated **only by mouse movement, speed, and direction**

---

### Mouse Interactions

#### 1. Cursor Pressure

* The cursor presses into the surface as it moves
* The surface **dents inward** beneath the cursor
* The faster the cursor moves, the deeper and wider the deformation

#### 2. Elastic Drag

* Text and UI elements **lag behind the cursor**
* Elements stretch toward the cursor like elastic bands
* When the cursor stops, elements **snap back** with damped oscillation

#### 3. Wave Propagation

* Quick mouse movements create **ripples** across the interface
* Waves spread outward and gradually lose energy
* Slow movement produces almost no visible waves

#### 4. Release & Recovery

* When the cursor leaves an area:

  * The surface slowly returns to its neutral state
  * No instant reset — recovery feels physical and organic
* Slight overshoot is encouraged (rubber-like behavior)

---

### Click Interaction

* Click applies a **strong impulse**
* A visible elastic shockwave expands from the click point
* Nearby elements stretch, compress, then stabilize

---

### Visual Style

* Extremely minimal
* Neutral background
* No gradients or illustrations
* Motion is the main visual language
* Subtle shadows or depth only when deformation occurs

---

### Typography

* Clean, geometric sans-serif
* Text should **bend and stretch**, never break
* Legibility is preserved even during deformation

---

### Motion Philosophy

* All motion must follow:

  * Spring physics
  * Damping
  * Inertia
* No linear or mechanical easing
* Everything should feel **soft but controlled**

---

### Emotional Tone

* Calm
* Satisfying
* Intelligent
* Feels “touchable” even without touch

---

### Conceptual Meaning

This interface explores the idea that:

> “Interaction is not instant — it leaves tension behind.”

The cursor is not a pointer.
It is a **force applied to a living surface**.

---

### Technical Direction (optional)

* Real-time deformation driven by cursor velocity
* Spring-based physics model
* Continuous animation loop
* No preset keyframes

---

### Final Impression

The user should:

* Want to move the mouse slowly and deliberately
* Feel resistance and release
* Trust the interface as if it were physical

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3d16cf33-1d83-4b86-8444-70152c6bf424).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
