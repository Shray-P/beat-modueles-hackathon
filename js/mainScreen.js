
import { screen } from "./main.js"

// Set screen to main screen
export function gotoMainScreen() {
  screen.replaceChildren(mainScreen)
}

// Create main screen
const mainScreen = document.createElement("div")
mainScreen.className = "main-screen"

mainScreen.innerHTML = `
  <h1 class="title">AI PI</h1>
  <span class="main-screen-img"></span>
  <div class="play-btn-container">
    <button class="play-btn big-button">Play</button>
  </div>
`

// Set play button callback
const playBtn = mainScreen.querySelector(".play-btn")

playBtn.addEventListener("click", async () => {
  const { gotoInstructionScreen } = await import("./instructionScreen.js")
  gotoInstructionScreen()
})
