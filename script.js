/* HOME PAGE */
var displayN = document.getElementById("feedback");
var displayQ = document.getElementById("yourQuestion");
var button = document.getElementById("confirm");

if (button) {
  button.addEventListener("click", showResponse);
}

function showResponse() {
  var name = document.getElementById("myName").value;
  var question = document.getElementById("myQ").value;

  displayQ.innerHTML = "Q: " + question;
  displayN.innerHTML = "Thanks " + name + " for your question! We'll get back to you soon!";
}

var factList = [
  "DeepMind’s AI model, AlphaFold, solved protein structures scientists struggled with for 50 years.",
  "AI is unbeatable at games. Chess, Go, Dota 2—AI has crushed world champions in all of them.",
  "Google trained its AI to recognize cats—just by watching YouTube!",
  "Your TikTok and Instagram feeds? Totally curated by AI to keep you scrolling.",
  "AI can clone voices. It can learn your voice from a few seconds of audio—and mimic it perfectly.",
  "AI helps scan security footage, identify suspects, and even predict crime hotspots.",
  "AI scans X-rays and detects diseases—sometimes better than humans.",
  "The first AI chatbot, ELIZA, was built in 1966—and acted like a therapist."
];

var fact = document.getElementById("fact");
var factButton = document.getElementById("factButton");
var count = 0;

if (factButton) {
  factButton.addEventListener("click", displayFact);
}

function displayFact() {
  fact.innerHTML = factList[count];
  count++;
  if (count == factList.length) {
    count = 0;
  }
}

/*********************************************************/

/* IMPACT PAGE */
