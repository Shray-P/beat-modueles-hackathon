import { screen } from "./main.js"
import { gotoMainScreen } from "./mainScreen.js"
import { gotoWebpageScreen } from "./webpageScreen.js"

import level1 from './levels/level1.json' with { type: 'json' };
import level2 from './levels/level2.json' with { type: 'json' };
import level3 from './levels/level3.json' with { type: 'json' };

// Store level and question data
const levels = [
  level1,
  level2,
  level3
]

let currentLevel = 0
let currentQuestion = 0
let score = 0

let questions = levels[currentLevel].questions
let questionData = questions[currentQuestion]


// Set screen to question screen
export function gotoQuestionScreen() {
  const statement = questionScreen.querySelector(".statement")
  statement.textContent = questionData.statement

  const levelElem = questionScreen.querySelector('.level')
  levelElem.textContent = currentLevel + 1

  const questionElem = questionScreen.querySelector('.question')
  questionElem.textContent = currentQuestion + 1

  const scoreElem = questionScreen.querySelector('.score')
  scoreElem.textContent = score.toString()

  const ansResp = questionScreen.querySelector(".answer-response")
  ansResp.textContent = ""

  const sourceBtnContainer = questionScreen.querySelector('.source-btn-container')
  sourceBtnContainer.replaceChildren()

  // Creates and adds source buttons to question screen for each source
  questionData.sources.forEach(({ url, title, text }) => {
    const btn = document.createElement('button')
    btn.className = `source-btn`
    btn.textContent = title
    btn.addEventListener('click', () => {
      gotoWebpageScreen(
        url,
        title,
        text
      )
    })
    sourceBtnContainer.appendChild(btn)
  })

  const nextQuestionBtn = questionScreen.querySelector(".next-question-btn")
  nextQuestionBtn.disabled = true

  screen.replaceChildren(questionScreen)
  screen.scrollTo({ top: 0 });
}

// Check the users answer and display response
function checkAnswer(answer) {
  const correct = (answer === questionData.correctAnswer)

  const message = correct ? "Correct!" : "Incorrect"

  score += correct ? 10 : 0

  const ansResp = questionScreen.querySelector(".answer-response")
  ansResp.textContent = message

  const nextQuestionBtn = questionScreen.querySelector(".next-question-btn")
  nextQuestionBtn.disabled = false

  const scoreElem = questionScreen.querySelector('.score')
  scoreElem.textContent = score.toString()
}

// Changes the level and quesion data to match the next question
// Returns true if more questions are left
function nextQuestion() {
  if (currentLevel == levels.length - 1 && currentQuestion == questions.length - 1) {
    return false
  }

  currentQuestion += 1
  if (currentQuestion == questions.length) {
    currentLevel += 1
    currentQuestion = 0
  }
  questions = levels[currentLevel].questions
  questionData = questions[currentQuestion]

  return true
}

// Create question screen
const questionScreen = document.createElement("div")
questionScreen.className = "question-screen"
questionScreen.innerHTML = `
  <div class="status">
    <div>Level <span class="level"></span></div>
    <div>Score <span class="score"></span></div>
    <div>Question <span class="question"></span></div>
  </div>

  <div class="statement"></div>

  Read the sources:
  <div class="source-btn-container">
  </div>

  <p>
    Is the statement true or false?
  </p>
  <div class="answer-btn-container"></div>
  <div class="answer-response"></div>
  <div class="navigation-btn-container"> 
    <button class="next-question-btn" disabled >Next question</button>
    <button class="main-screen-btn">Back to main screen</button>
  </div>
`
// Add answer buttons
const answerBtnContainer = questionScreen.querySelector(".answer-btn-container")

// Create and add true button

const trueBtn = document.createElement("button")
trueBtn.className = "answer-btn true"
console.log(trueBtn.style)
trueBtn.textContent = "True"
trueBtn.addEventListener("click", () => { checkAnswer(true) })
answerBtnContainer.appendChild(trueBtn)

// Create and add false button
const falseBtn = document.createElement("button")
falseBtn.className = "answer-btn false"
falseBtn.textContent = "False"
falseBtn.addEventListener("click", () => { checkAnswer(false) })
answerBtnContainer.appendChild(falseBtn)

// Set callbck for main screen button
const nextQuestionBtn = questionScreen.querySelector(".next-question-btn")
nextQuestionBtn.addEventListener("click", () => {
  const questionLeft = nextQuestion()
  if (!questionLeft) {
    gotoMainScreen()
  }
  else {
    gotoQuestionScreen()
  }
})

// Set callbck for main screen button
const mainScreenBtn = questionScreen.querySelector(".main-screen-btn")
mainScreenBtn.addEventListener("click", () => gotoMainScreen())
