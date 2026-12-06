
import { screen } from "./main.js"

// Set screen to instruction screen
export function gotoInstructionScreen() {
  screen.replaceChildren(instructionScreen)
}

// Create instruction screen
const instructionScreen = document.createElement("div")
instructionScreen.className = "instruction-screen"

instructionScreen.innerHTML = `
  <h1 class="instruction-title">How to Play</h1>

  <div class="instruction-container">
    <h2>Instructions</h2>

    <p>
      Welcome to AI Private Investigator!

      You will be presented with a series of statements.
      Your task is to investigate the available sources
      and determine whether each statement is true or false.

      Read the sources carefully before making your decision.

      You will receive one point for every correct answer.
      Try to achieve the highest score possible!
    </p>
  </div>

  <div class="navigation-btn-container">
    <button class="main-screen-btn">Back to Main Screen</button>
    <button class="continue-btn">Continue</button>
  </div>
`

// Back to main screen
const mainScreenBtn = instructionScreen.querySelector(".main-screen-btn")

mainScreenBtn.addEventListener("click", async () => {
  const { gotoMainScreen } = await import("./mainScreen.js")
  gotoMainScreen()
})

// Continue to question screen
const continueBtn = instructionScreen.querySelector(".continue-btn")

continueBtn.addEventListener("click", async () => {
  const { gotoQuestionScreen } = await import("./questionScreen.js")
  gotoQuestionScreen()
})
