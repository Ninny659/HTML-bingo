const gameArea = document.getElementById("game_container");
const resetButton = document.getElementById("reset");

var wordContent = [
  "What are you doing? (Work)",
  "Our past trip...",
  "When married??",
  "Your Sister said!",
  "Have you got a boyfriend",
  "Sahin drinking",
  "Jolene anything",
  "Dad retirement comment",
  "Shit talks, anyone",
  "Bought something brand new",
  "Future Trips",
  "You're fat/weight comment",
  "Movin back to Mildura?",
  "Hows Melbourne?",
  "[Stupid Laugh]",
  "She behaves [Dad]",
  "Sold the house?",
  "When are you moving out?",
  "Bondi Comment",
  "Anti-Albo comment",
  "Sahin big present",
  "Par smoking",
  "Racist Comment",
  "When children??",
  "Salih mention",
];

// Cookie functions
function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = "expires=" + date.toUTCString();
  document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == " ") c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

const size = 5 * 5;

// Check if we have a saved game
let savedOrder = getCookie("bingo_order");
let savedMarked = getCookie("bingo_marked");

if (savedOrder) {
  // Load saved word order
  wordContent = JSON.parse(decodeURIComponent(savedOrder));
} else {
  // Shuffle the words
  for (let index = size; 0 < index; index--) {
    let rnd = getRandomInt(size);
    let temp = wordContent[rnd];
    wordContent[rnd] = wordContent[index - 1];
    wordContent[index - 1] = temp;
  }
  // Save the shuffled order
  setCookie("bingo_order", encodeURIComponent(JSON.stringify(wordContent)), 30);
}

// Create the game board
for (let index = 0; index < size; index++) {
  var element = document.createElement("div");
  var label = document.createElement("label");
  element.appendChild(label);
  element.className = "game-cell";
  element.id = index;
  if (index == (size - 1) / 2) {
    label.innerText = "Free";
  } else label.innerText = wordContent[index];
  gameArea.appendChild(element);
}

// Restore marked cells
if (savedMarked) {
  const markedCells = JSON.parse(savedMarked);
  markedCells.forEach((cellIndex) => {
    addCross(cellIndex);
  });
}

// Function to add cross
function addCross(index) {
  const cells = document.getElementsByClassName("game-cell");
  const cross = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  cross.id = "cross-overlay";
  cross.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  cross.setAttribute("viewBox", "0 0 650 512.55");
  cross.style.position = "absolute";
  cross.style.top = "0";
  cross.style.left = "15px";
  cross.style.width = "100%";
  cross.style.height = "100%";
  cross.style.pointerEvents = "none";

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("fill", "#F10100");
  path.setAttribute("fill-rule", "nonzero");
  path.setAttribute(
    "d",
    "M366.76 187.49c-24.98 25.3-46.02 46.99-64.72 66.8 41.13 47.31 82.57 91.21 159.57 160.49 10.58 9.52 16.34 18.15 15.26 26.89-1.12 9.04-8.97 16.03-25.51 21.42l-.54.14c-105.31 34.11-91.92 13.16-158.66-68.87-21.91-24.69-40.46-46.2-57.13-65.72-37.96 44.38-74.46 91.19-133.98 166.84-8.81 11.19-17.04 17.5-25.83 17.01-9.1-.52-16.59-7.89-23.06-24.05l-.18-.52c-40.96-102.84-19.2-90.84 58.26-162.86 24.98-25.3 46.02-46.99 64.72-66.8-41.13-47.31-82.57-91.2-159.57-160.49C4.81 88.25-.95 79.62.13 70.88c1.12-9.04 8.97-16.03 25.51-21.42l.54-.14c105.31-34.11 91.92-13.16 158.66 68.87 21.9 24.69 40.46 46.2 57.13 65.72 37.96-44.38 74.46-91.19 133.98-166.84C384.76 5.88 392.99-.43 401.78.06c9.1.52 16.59 7.89 23.06 24.05l.18.52c40.96 102.84 19.2 90.84-58.26 162.86z",
  );

  cross.appendChild(path);
  cells[index].style.position = "relative";
  cells[index].appendChild(cross);
}

// Function to save marked cells
function saveMarkedCells() {
  const cells = document.getElementsByClassName("game-cell");
  const marked = [];
  for (let i = 0; i < cells.length; i++) {
    if (cells[i].querySelector("#cross-overlay")) {
      marked.push(i);
    }
  }
  setCookie("bingo_marked", JSON.stringify(marked), 30);
}

// Add click listeners
const cells = document.getElementsByClassName("game-cell");
for (let index = 0; index < cells.length; index++) {
  cells[index].addEventListener("click", function (event) {
    // Check if cross already exists
    const existingCross = cells[index].querySelector("#cross-overlay");

    if (existingCross) {
      // Remove the cross if it exists
      existingCross.remove();
    } else {
      // Add the cross
      addCross(index);
    }

    // Save the current state
    saveMarkedCells();
  });
}

resetButton.addEventListener("click", function (event) {

});
