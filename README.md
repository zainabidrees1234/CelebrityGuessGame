# Celebrity Finder Game

## Project Overview

The Celebrity Finder Game is an interactive web-based project developed for the Design and Analysis of Algorithms course. This project is based on Puzzle #81: Celebrity Problem Revisited from the book *Algorithmic Puzzles*.

In this problem, a celebrity is a person who does not know anyone in the group but is known by every other person. The goal of the game is to identify whether a celebrity exists by asking questions in the form:

> Does person A know person B?

The project converts the theoretical solution of the Celebrity Problem into an interactive game where users can ask questions, collect clues, make guesses, and compare algorithmic approaches.

---

## Course Information

**Course:** Design and Analysis of Algorithms  
**Assignment:** Assignment #4: Project Part II  
**Project Title:** Celebrity Finder Game  
**Class:** BS(CS)-5(A) Morning  
**University:** Bahria University Islamabad Campus  

---

## Problem Statement

In a group of `n` people, a celebrity is defined as a person who satisfies two conditions:

1. The celebrity knows nobody.
2. Every other person knows the celebrity.

The relationship between people is represented using a matrix:

```text
Know[i][j] = true
```

This means person `i` knows person `j`.

```text
Know[i][j] = false
```

This means person `i` does not know person `j`.

A person is considered a celebrity only if:

```text
Know[celebrity][j] = false
```

for every other person `j`, and:

```text
Know[j][celebrity] = true
```

for every other person `j`.

---

## Objectives

The main objectives of this project are:

- To create an interactive game based on the Celebrity Problem.
- To provide a simple and user-friendly interface.
- To allow users to ask questions such as “Does person A know person B?”
- To allow users to guess the celebrity.
- To include an option for “No Celebrity.”
- To implement the Brute Force algorithm.
- To implement the Decrease-and-Conquer algorithm.
- To compare both algorithms based on their working and complexity.

---

## Technologies Used

This project is developed using:

- HTML
- CSS
- JavaScript

No external frameworks are required to run the project.

---

## Project Files

```text
Celebrity-Finder-Game/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── report
    |── report.tex
    |── figures/
        ├── main-game.png
        ├── question-output.png
        ├── guess-result.png
        ├── algorithm-visualizer.png
        |── analysis-tab.png
        |── bahria-logo.png
```

---

## File Description

| File Name | Description |
|---|---|
| `index.html` | Contains the structure of the game interface |
| `style.css` | Contains the styling and layout of the game |
| `script.js` | Contains the game logic and algorithm implementation |
| `README.md` | Contains project explanation and setup details |
| `report folder` | Contains the LaTeX project report, figures section for latex |
---

## Game Features

The Celebrity Finder Game includes the following features:

- Interactive game interface
- Random celebrity case generation
- Random no-celebrity case generation
- Question-based clue system
- User guessing option
- No Celebrity option
- Brute Force algorithm demonstration
- Decrease-and-Conquer algorithm demonstration
- Algorithm comparison and analysis
- Question/check counter for algorithm performance

---

## Main Game Logic

The main question in the puzzle is:

```javascript
function askKnowsQuestion(personA, personB) {
  questionCount += 1;
  return knowMatrix[personA][personB];
}
```

This function checks whether one person knows another person and increases the question count.

---

## Celebrity Case Creation

The game can create a valid celebrity case using a relationship matrix.

In this case:

- The celebrity does not know anyone.
- Every other person knows the celebrity.
- Other relationships are generated randomly.

```javascript
function createCelebrityRelationships(matrix, celebrityIndex) {
  const count = matrix.length;

  for (let i = 0; i < count; i += 1) {
    for (let j = 0; j < count; j += 1) {
      if (i === j) {
        matrix[i][j] = false;
      } else if (i === celebrityIndex) {
        matrix[i][j] = false;
      } else if (j === celebrityIndex) {
        matrix[i][j] = true;
      } else {
        matrix[i][j] = Math.random() >= 0.5;
      }
    }
  }
}
```

---

## No Celebrity Case Creation

The game can also create a no-celebrity case.

In this case, every person knows at least one other person, so no one can satisfy the celebrity condition.

```javascript
function createNoCelebrityRelationships(matrix) {
  const count = matrix.length;

  for (let i = 0; i < count; i += 1) {
    for (let j = 0; j < count; j += 1) {
      matrix[i][j] = i !== j && Math.random() >= 0.45;
    }
  }

  for (let i = 0; i < count; i += 1) {
    const nextPerson = (i + 1) % count;
    matrix[i][nextPerson] = true;
  }
}
```

---

## Algorithms Implemented

### 1. Brute Force Algorithm

The Brute Force algorithm checks every person one by one as a possible celebrity.

For each person, it checks:

- Whether that person knows anyone.
- Whether everyone else knows that person.

If both conditions are satisfied, that person is declared the celebrity.

#### Time Complexity

```text
O(n²)
```

#### Space Complexity

```text
O(1)
```

---

### 2. Decrease-and-Conquer Algorithm

The Decrease-and-Conquer algorithm works in two main phases:

1. Candidate selection
2. Candidate verification

In the candidate selection phase, the algorithm eliminates one non-celebrity at each step. After one possible candidate remains, it verifies whether that person actually satisfies the celebrity conditions.

#### Time Complexity

```text
O(n)
```

#### Space Complexity

```text
O(1)
```

---

## Algorithm Comparison

| Algorithm | Working Method | Time Complexity | Space Complexity |
|---|---|---|---|
| Brute Force | Checks every person as a possible celebrity | O(n²) | O(1) |
| Decrease-and-Conquer | Eliminates non-celebrities and verifies final candidate | O(n) | O(1) |

The Decrease-and-Conquer algorithm is better because it solves the problem in linear time, while the Brute Force algorithm may require checking every pair of people.

---

## How to Run the Project

Follow these steps to run the project:

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in any web browser.
4. Start using the Celebrity Finder Game.

No installation is required.

---

## How to Clone the Repository

Use the following command:

```bash
git clone https://github.com/zainabidrees1234/CelebrityGuessGame.git
```

Then open the folder:

```bash
cd celebrity-finder-game
```

Open `index.html` in your browser.

---

## Sample Output Screenshots

The project report includes screenshots for:

- Main game window
- Question output screen
- Guess result screen
- Algorithm visualizer output
- Analysis tab showing algorithm comparison

Screenshots are stored in the `figures` folder.

---

## Conclusion

This project successfully converts the Celebrity Problem into an interactive game. The user can ask questions, collect clues, and guess whether a celebrity exists.

The project also demonstrates two algorithmic approaches: Brute Force and Decrease-and-Conquer. The Brute Force approach is easy to understand but less efficient, while the Decrease-and-Conquer approach is more optimized because it eliminates one non-celebrity at each step and solves the problem in linear time.

Therefore, the Decrease-and-Conquer algorithm is the better approach for solving the Celebrity Problem efficiently.

---

## References

1. Levitin, A., & Levitin, M. (2011). *Algorithmic Puzzles*. Oxford University Press.
2. *Design and Analysis of Algorithms Lecture Notes* taught by Ma'am Saima Jawad Department of Computer Science, Bahria University Islamabad Campus.
3. OpenAI Codex. Used for code formatting, code settings, and project structure assistance.