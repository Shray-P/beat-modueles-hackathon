import { screen } from "./main.js"
import { gotoQuestionScreen } from "./questionScreen.js"

// Set screen to webpage
export function gotoWebpageScreen(url, title, text) {
  screen.replaceChildren(webpageScreen)

  const urlElem = webpageScreen.querySelector(".webpage-url")
  urlElem.innerHTML = url

  const titleElem = webpageScreen.querySelector(".webpage-title")
  titleElem.innerHTML = title

  const textElem = webpageScreen.querySelector(".webpage-text")
  textElem.innerHTML = text
}

// Creates webpage screen
const webpageScreen = document.createElement('div')
webpageScreen.class = 'webpage-screen'
webpageScreen.innerHTML = `
  <div class="webpage-heading">
    <span class="web-icon"></span>
    <span class="webpage-url"></span> 
    <button class="webpage-exit-btn"></button>
  </div>
  <span class="webpage-title"></span> 
  <p class="webpage-text">
  </p>
`

// Creates exit button for webpage
const webpageExitBtn = webpageScreen.querySelector(".webpage-exit-btn")
webpageExitBtn.textContent = '×'
webpageExitBtn.addEventListener('click',
  () => gotoQuestionScreen()
)



