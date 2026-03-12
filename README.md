# Merge Sort Visualizer – Divide and Conquer

A step-by-step interactive visualization of the **Merge Sort** algorithm for Design and Analysis of Algorithms (DAA) coursework.

---

## Project Description

This project visualizes the **Merge Sort** algorithm in real time. It demonstrates how the divide-and-conquer paradigm works through:

- **Visual bar representation** of the array (height = value)
- **Phase indicators** for Divide, Conquer, and Combine
- **Color-coded steps** for each phase
- **Recursion tree** showing how the array is split
- **Time complexity analysis** with recurrence relation

---

## Algorithm Explanation

### Divide
Split the array into two halves (left and right subarrays).

### Conquer
Recursively sort both halves using the same merge sort algorithm until subarrays have one element (base case).

### Combine
Merge the two sorted halves into a single sorted array by comparing elements and placing them in order.

---

## Recurrence Relation

For Merge Sort:

```
T(n) = 2T(n/2) + O(n)
```

Where:
- `2T(n/2)` — two recursive calls on half-sized arrays
- `O(n)` — cost of merging two sorted subarrays

### Using the Master Theorem

- Compare `n^(log_b a) = n^(log_2 2) = n` with `f(n) = O(n)`
- Since `f(n) = Θ(n^1)`, we are in **Case 2** of the Master Theorem
- **Time Complexity = O(n log n)**

---

## Technologies Used

- **HTML** — structure and layout
- **CSS** — styling, themes, and animations
- **JavaScript** — Merge Sort logic and visualization

No external frameworks or libraries.

---

## How to Run

1. Open the project folder.
2. Double-click `index.html` or open it in a web browser (Chrome, Firefox, Edge, etc.).

No server or build step required.

---

## Usage

- **Generate Random Array** — Create 25 random values (10–300)
- **Start Merge Sort** — Run the algorithm with visualization
- **Reset** — Clear and generate a new array
- **Animation Speed** — Slider to control step delay (1 = slowest, 10 = fastest)

---

## Color Legend

| Color  | Phase     | Meaning                    |
|--------|-----------|----------------------------|
| Blue   | Default   | Unsorted / normal state    |
| Purple | Divide    | Subarray being split       |
| Yellow | Combine   | Bars being compared        |
| Green  | Sorted    | Elements in final position |

---

*Divide and Conquer Algorithm Visualization – Merge Sort*
