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

//Get current question from questions array
const statement = questions[0]["statement"]
const sources = questions[0]["sources"]

//Searches through HTML file to find "screen" class -> <div class="screen">
//Note! document means the HTML object currently loaded into the browser
const screen = document.getElementsByClassName("screen")[0]

//Creates the pop-up window -> Equivalent of creating <div id="source-overlay"></div>
const overlay = document.createElement('div');
overlay.id = 'source-overlay'; //Sets the name of the pop-up windows

//Creates the exit button
const overlayExitBtn = document.createElement('button');
overlayExitBtn.id = "source-overlay-exit-btn" //Sets the name of the exit button
overlayExitBtn.addEventListener(
  'click', //Spesify event to be a click on the button
  (event) => {
    console.log("===")
    document.getElementById('source-overlay')?.remove()}) //Removes the overlay from the webpage
overlayExitBtn.innerHTML = "X" //Creates a new HTML button element
overlay.appendChild(overlayExitBtn) //Attaches HTML element as a child of the overlay class

//Code for source buttons
sources.forEach(({ title, text }) => { //Iterates through every object in the sources array
  //Creates a button for each source in the array
  const btn = document.createElement("button")
  btn.className = `source-btn ${title}`
  btn.innerHTML = title
  btn.addEventListener(
    'click', 
    (event) => {
    console.log(text)
    overlay.appendChild(text)
    document.body.appendChild(overlay);
  });
  screen.appendChild(btn)
})



