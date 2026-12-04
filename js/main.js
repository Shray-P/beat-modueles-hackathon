const questions = [{
  statement: "Goldfish only have a three-second memory",
  sources: [
    {
      url: "www.goldfish.org",
      title: "Goldfish in the sea",
      text: "Goldfish are able to retain a spatial memory for at least six months, solving the task with increasing speed despite not performing the task for long periods of time!"
    },
    {
      url: "www.underwater-articles.co.uk",
      title: "Underwater articles",
      text: "Goldfish have a memory span of at least three months and can distinguish between different shapes, colors, and sounds!"
    }
  ],
  correctAnswer: false
}]


const { statement, sources, correctAnswer } = questions[0]

const screen = document.querySelector('.screen')

function gotoMainScreen() {
  screen.replaceChildren(mainScreen)
}

// Set screen to question screen
function gotoQuestionScreen() {
  screen.replaceChildren(questionScreen)
}

// Set screen to webpage
function gotoWebpageScreen(url, title, text) {
  screen.replaceChildren(webpageScreen)
  const titleElem = webpageScreen.querySelector(".webpage-title")
  titleElem.innerHTML = title
  const textElem = webpageScreen.querySelector(".webpage-text")
  textElem.innerHTML = text
  const urlElem = webpageScreen.querySelector(".webpage-url")
  urlElem.innerHTML = url
}

// Check the users answer
function checkAnswer(answer) {
  const message = (answer === correctAnswer) ? "Correct!" : "Incorrect"

  const ansResp = questionScreen.querySelector(".answer-response")
  ansResp.textContent = message

}

// Create main screen
const mainScreen = document.createElement("div")
mainScreen.className = "main-screen"
mainScreen.innerHTML = `
  <h1 class="title">AI PI</h1>
  <p>Find the fake sources</p>
  <div class="play-btn-container">
    <button class="play-btn">Play</button>
  </div> 
  `

// Set play button callback
const playBtn = mainScreen.querySelector(".play-btn")
playBtn.addEventListener("click", () => {
  gotoQuestionScreen()
})


// Create question screen
const questionScreen = document.createElement("div")
questionScreen.className = "question-screen"
questionScreen.innerHTML = `
  <div class="statement">${statement}</div>

  Read the sources:
  <div class="source-btn-container">
  </div>

  <p>
    Is the statement true or false?
  </p>
  <div class="answer-btn-container">
  </div>
  <div class="answer-response"></div>
  <div class="main-screen-btn-container"> 
    <button class="main-screen-btn">Back to main screen</button>
  </div>
`

// Creates and adds source buttons to question screen for each source
const sourceBtnContainer = questionScreen.querySelector('.source-btn-container')
sources.forEach(({ url, title, text }) => {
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


// Add answer buttons
const answerBtnContainer = questionScreen.querySelector(".answer-btn-container")

// Create and add true button
const trueBtn = document.createElement("button")
trueBtn.className = "answer-btn"
trueBtn.textContent = "True"
trueBtn.addEventListener("click", () => { checkAnswer(true) })
answerBtnContainer.appendChild(trueBtn)

// Create and add false button
const falseBtn = document.createElement("button")
falseBtn.className = "answer-btn"
falseBtn.textContent = "False"
falseBtn.addEventListener("click", () => { checkAnswer(false) })
answerBtnContainer.appendChild(falseBtn)

// Set callbck for main screen button
const mainScreenBtn = questionScreen.querySelector(".main-screen-btn")
mainScreenBtn.addEventListener("click", () => gotoMainScreen())

// Creates webpage screen
const webpageScreen = document.createElement('div')
webpageScreen.class = 'webpage-screen'
webpageScreen.innerHTML = `
  <div class="webpage-heading">
    <span></span>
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


// Sets initial screen
gotoMainScreen()
