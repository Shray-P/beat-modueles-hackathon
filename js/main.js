const questions = [{
  statement: "goldfish",
  sources: [
    { title: "source-1", text: "text" },
    { title: "source 2", text: "text2" }
  ]
}]

const { statement, sources } = questions[0]

const screen = document.querySelector('.screen')
const sourceContainer = document.querySelector('.source-container')
document.querySelector('.statement').textContent = statement

const overlay = document.createElement('div') //creates the coverlay
overlay.id = 'source-overlay'

//Creates exit button
const overlayExitBtn = document.createElement('button')// creates the exit buttion from the overlay
overlayExitBtn.id = 'source-overlay-exit-btn'
overlayExitBtn.textContent = 'X'
overlayExitBtn.addEventListener('click', () => overlay.remove()) // once clicked exit overlay
overlay.appendChild(overlayExitBtn)

//Creates source buttons
sources.forEach(({ title, text }) => { //Loops through the questions table
  const btn = document.createElement('button') //Create a button element
  btn.className = `source-btn ${title}` //Adds the name to the button
  btn.textContent = title //Adds the name of the button as the title of the overlay
  btn.addEventListener('click', () => {
    overlay.querySelector('p')?.remove() //Deletes the p element (text box) so they don't start stacking up (created below)
    const p = document.createElement('p') //Creates a text box
    p.textContent = text //Populate the text box with the full source
    overlay.appendChild(p)
    document.body.appendChild(overlay)
  })
  sourceContainer.appendChild(btn)
})