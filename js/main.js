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

const overlayExitBtn = document.createElement('button')// creates the exit buttion from the overlay
overlayExitBtn.id = 'source-overlay-exit-btn'
overlayExitBtn.textContent = 'X'
overlayExitBtn.addEventListener('click', () => overlay.remove()) // once clicked exit overlay
overlay.appendChild(overlayExitBtn)

sources.forEach(({ title, text }) => {
  const btn = document.createElement('button')
  btn.className = `source-btn ${title}`
  btn.textContent = title
  btn.addEventListener('click', () => {
    overlay.querySelector('p')?.remove()
    const p = document.createElement('p')
    p.textContent = text
    overlay.appendChild(p)
    document.body.appendChild(overlay)
  })
  sourceContainer.appendChild(btn)
})