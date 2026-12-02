const questions = [{
  "statement": "goldfish",
  "sources": [
    {
      "title": "source-1",
      "text": "text"
    },
    {
      "title": "source 2",
      "text": "text2"
    }
  ]
}]

// Get current question

const statement = questions[0]["statement"]
const sources = questions[0]["sources"]

const screen = document.getElementsByClassName("screen")[0]

const overlay = document.createElement('div');
overlay.id = 'source-overlay';

const overlayExitBtn = document.createElement('button');
overlayExitBtn.id = "source-overlay-exit-btn"
overlayExitBtn.addEventListener(
  'click',
  (event) => {
    console.log("===")
    document.getElementById('source-overlay')?.remove()
  })
overlayExitBtn.innerHTML = "X"
overlay.appendChild(overlayExitBtn)


sources.forEach(({ title, text }) => {
  const btn = document.createElement("button")
  btn.className = `source-btn ${title}`
  btn.innerHTML = title
  btn.addEventListener('click', (event) => {
    console.log(text)
    overlay.appendChild(text)
    document.body.appendChild(overlay);
  });
  screen.appendChild(btn)
})



