// Celebrity Finder Game
// This file keeps the logic close to the Assignment 3 pseudocode.

let people = [];
let knowMatrix = [];
let hiddenCelebrity = null;
let questionCount = 0;

const peopleCountInput = document.getElementById("peopleCount");
const scenarioTypeInput = document.getElementById("scenarioType");
const personAInput = document.getElementById("personA");
const personBInput = document.getElementById("personB");
const guessPersonInput = document.getElementById("guessPerson");
const questionCountText = document.getElementById("questionCount");
const scenarioLabel = document.getElementById("scenarioLabel");
const answerBox = document.getElementById("answerBox");
const guessResult = document.getElementById("guessResult");
const peopleCards = document.getElementById("peopleCards");
const questionLog = document.getElementById("questionLog");
const decreaseSteps = document.getElementById("decreaseSteps");
const bruteSteps = document.getElementById("bruteSteps");
const decreaseSummary = document.getElementById("decreaseSummary");
const bruteSummary = document.getElementById("bruteSummary");

document.getElementById("newGameBtn").addEventListener("click", startGame);
document.getElementById("askBtn").addEventListener("click", askQuestion);
document.getElementById("guessBtn").addEventListener("click", checkGuess);
document.getElementById("clearLogBtn").addEventListener("click", clearQuestionLog);
document.getElementById("runDecreaseBtn").addEventListener("click", runDecreaseAndConquer);
document.getElementById("runBruteBtn").addEventListener("click", runBruteForce);

document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => showTab(button.dataset.tab));
});

startGame();

function showTab(tabName) {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabName);
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === tabName);
  });
}

function startGame() {
  const count = Number(peopleCountInput.value);
  const scenarioType = scenarioTypeInput.value;

  people = createPeople(count);
  questionCount = 0;
  hiddenCelebrity = chooseCelebrity(count, scenarioType);
  knowMatrix = createKnowMatrix(count, hiddenCelebrity);

  updatePersonSelectors();
  renderPeopleCards();
  clearQuestionLog();
  clearAlgorithmOutput();
  updateQuestionCount();

  answerBox.className = "answer-box";
  answerBox.textContent = "Ask a question to reveal one relationship.";
  guessResult.className = "answer-box neutral";
  guessResult.textContent = "Your result will appear here.";

  scenarioLabel.textContent = hiddenCelebrity === null
    ? "No-celebrity case"
    : "Celebrity hidden";
}

function createPeople(count) {
  const list = [];

  for (let i = 0; i < count; i += 1) {
    list.push({
      id: i,
      name: `Person ${i + 1}`
    });
  }

  return list;
}

function chooseCelebrity(count, scenarioType) {
  if (scenarioType === "none") {
    return null;
  }

  if (scenarioType === "celebrity") {
    return randomNumber(count);
  }

  const shouldHaveCelebrity = Math.random() >= 0.35;
  return shouldHaveCelebrity ? randomNumber(count) : null;
}

function createKnowMatrix(count, celebrityIndex) {
  const matrix = [];

  for (let i = 0; i < count; i += 1) {
    matrix[i] = [];

    for (let j = 0; j < count; j += 1) {
      matrix[i][j] = false;
    }
  }

  if (celebrityIndex === null) {
    createNoCelebrityRelationships(matrix);
    return matrix;
  }

  createCelebrityRelationships(matrix, celebrityIndex);
  return matrix;
}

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

function createNoCelebrityRelationships(matrix) {
  const count = matrix.length;

  for (let i = 0; i < count; i += 1) {
    for (let j = 0; j < count; j += 1) {
      matrix[i][j] = i !== j && Math.random() >= 0.45;
    }
  }

  // This cycle guarantees every person knows at least one person.
  // Therefore nobody can satisfy the celebrity rule.
  for (let i = 0; i < count; i += 1) {
    const nextPerson = (i + 1) % count;
    matrix[i][nextPerson] = true;
  }
}

function updatePersonSelectors() {
  personAInput.innerHTML = "";
  personBInput.innerHTML = "";
  guessPersonInput.innerHTML = "";

  people.forEach((person) => {
    personAInput.add(createOption(person.id, person.name));
    personBInput.add(createOption(person.id, person.name));
    guessPersonInput.add(createOption(person.id, person.name));
  });

  guessPersonInput.add(createOption("none", "No Celebrity"));

  if (people.length > 1) {
    personBInput.value = "1";
  }
}

function createOption(value, text) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = text;
  return option;
}

function renderPeopleCards() {
  peopleCards.innerHTML = "";

  people.forEach((person) => {
    const card = document.createElement("article");
    card.className = "person-card";
    card.innerHTML = `
      <div class="avatar" aria-hidden="true"></div>
      <strong>${person.name}</strong>
      <span>Possible celebrity</span>
    `;
    peopleCards.appendChild(card);
  });
}

function askQuestion() {
  const personA = Number(personAInput.value);
  const personB = Number(personBInput.value);

  if (personA === personB) {
    answerBox.className = "answer-box wrong";
    answerBox.textContent = "Choose two different people.";
    return;
  }

  const answer = askKnowsQuestion(personA, personB);
  const answerText = answer ? "Yes" : "No";
  const message = `Does ${people[personA].name} know ${people[personB].name}? ${answerText}.`;

  answerBox.className = answer ? "answer-box correct" : "answer-box neutral";
  answerBox.textContent = message;
  addLogItem(questionLog, message);
  updateQuestionCount();
}

function askKnowsQuestion(personA, personB) {
  questionCount += 1;
  return knowMatrix[personA][personB];
}

function checkGuess() {
  const selectedGuess = guessPersonInput.value;
  const guessedNoCelebrity = selectedGuess === "none";
  const isCorrect = guessedNoCelebrity
    ? hiddenCelebrity === null
    : Number(selectedGuess) === hiddenCelebrity;

  if (isCorrect) {
    guessResult.className = "answer-box correct";
    guessResult.textContent = hiddenCelebrity === null
      ? "Correct. This group has no celebrity."
      : `Correct. ${people[hiddenCelebrity].name} is the celebrity.`;
  } else {
    guessResult.className = "answer-box wrong";
    guessResult.textContent = hiddenCelebrity === null
      ? "Wrong. Actually, this group has no celebrity."
      : `Wrong. The celebrity is ${people[hiddenCelebrity].name}.`;
  }
}

function runDecreaseAndConquer() {
  clearList(decreaseSteps);
  const originalQuestionCount = questionCount;
  let localQuestions = 0;
  let candidate = 0;
  let verifiedDoesNotKnow = new Set();
  let verifiedKnownBy = new Set();

  addLogItem(decreaseSteps, `Start with ${people[candidate].name} as candidate.`);

  for (let i = 1; i < people.length; i += 1) {
    localQuestions += 1;
    const candidateKnowsI = knowMatrix[candidate][i];

    if (candidateKnowsI) {
      const oldCandidate = candidate;
      addLogItem(
        decreaseSteps,
        `${people[candidate].name} knows ${people[i].name}, so ${people[candidate].name} cannot be celebrity. New candidate is ${people[i].name}.`
      );
      candidate = i;
      verifiedDoesNotKnow = new Set();
      verifiedKnownBy = new Set([oldCandidate]);
    } else {
      addLogItem(
        decreaseSteps,
        `${people[candidate].name} does not know ${people[i].name}, so ${people[i].name} cannot be celebrity. Candidate stays ${people[candidate].name}.`
      );
      verifiedDoesNotKnow.add(i);
    }
  }

  addLogItem(decreaseSteps, `Verification starts for final candidate: ${people[candidate].name}.`);

  for (let j = 0; j < people.length; j += 1) {
    if (candidate !== j) {
      if (verifiedDoesNotKnow.has(j)) {
        addLogItem(decreaseSteps, `Already known: ${people[candidate].name} does not know ${people[j].name}.`);
      } else {
        localQuestions += 1;

        if (knowMatrix[candidate][j]) {
          showDecreaseResult(candidate, false, localQuestions, `${people[candidate].name} knows ${people[j].name}.`);
          questionCount = originalQuestionCount;
          return;
        }
      }

      if (verifiedKnownBy.has(j)) {
        addLogItem(decreaseSteps, `Already known: ${people[j].name} knows ${people[candidate].name}.`);
      } else {
        localQuestions += 1;

        if (!knowMatrix[j][candidate]) {
          showDecreaseResult(candidate, false, localQuestions, `${people[j].name} does not know ${people[candidate].name}.`);
          questionCount = originalQuestionCount;
          return;
        }
      }
    }
  }

  showDecreaseResult(candidate, true, localQuestions, "Both celebrity conditions are satisfied.");
  questionCount = originalQuestionCount;
}

function showDecreaseResult(candidate, found, localQuestions, reason) {
  if (found) {
    addLogItem(decreaseSteps, `${reason} Result: ${people[candidate].name} is celebrity.`);
    decreaseSummary.textContent = `Result: ${people[candidate].name} found using ${localQuestions} questions. The theoretical maximum is 3n - 4.`;
  } else {
    addLogItem(decreaseSteps, `${reason} Result: No Celebrity.`);
    decreaseSummary.textContent = `Result: No Celebrity. The algorithm used ${localQuestions} questions. The theoretical maximum is 3n - 4.`;
  }
}

function runBruteForce() {
  clearList(bruteSteps);
  let localQuestions = 0;

  for (let i = 0; i < people.length; i += 1) {
    let isCelebrity = true;
    addLogItem(bruteSteps, `Check ${people[i].name} as a possible celebrity.`);

    for (let j = 0; j < people.length; j += 1) {
      if (i !== j) {
        localQuestions += 1;

        if (knowMatrix[i][j]) {
          isCelebrity = false;
        }

        localQuestions += 1;

        if (!knowMatrix[j][i]) {
          isCelebrity = false;
        }
      }
    }

    if (isCelebrity) {
      addLogItem(bruteSteps, `${people[i].name} satisfies both conditions.`);
      bruteSummary.textContent = `Result: ${people[i].name} found using ${localQuestions} checks.`;
      return;
    }

    addLogItem(bruteSteps, `${people[i].name} failed the celebrity test.`);
  }

  bruteSummary.textContent = `Result: No Celebrity. Brute Force used ${localQuestions} checks.`;
}

function clearQuestionLog() {
  clearList(questionLog);
}

function clearAlgorithmOutput() {
  clearList(decreaseSteps);
  clearList(bruteSteps);
  decreaseSummary.textContent = "Run the algorithm to see each step.";
  bruteSummary.textContent = "Run the algorithm to compare checks.";
}

function clearList(listElement) {
  listElement.innerHTML = "";
}

function addLogItem(listElement, text) {
  const item = document.createElement("li");
  item.textContent = text;
  listElement.appendChild(item);
}

function updateQuestionCount() {
  questionCountText.textContent = questionCount;
}

function randomNumber(max) {
  return Math.floor(Math.random() * max);
}
