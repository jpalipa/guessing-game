const win = function() { resultDisplay.innerHTML = "You WIN!"; }
const lose = function() { resultDisplay.innerHTML = "You LOSE!"; }
const cards = document.getElementsByName("card");
const playBtn = document.getElementById("start");
const scoreClear = document.getElementById("reset");
const decreaseCard = document.getElementById("decreaseCard");
const increaseCard = document.getElementById("increaseCard");
const resultDisplay = document.getElementById("result");
const scoreDisplay = document.getElementById("score");
const minCards = 2;
const maxCards = 5;
let playCards = 2;
let shinyCard;
let score = 0;


function randomNumber() {
	let rand = Math.floor(Math.random() * cards.length);
	return rand;
}

// prepares the game
function gameStart() {
	let card = randomNumber();
	let cardNum = card + 1;
	shinyCard = "card-" + cardNum;
	playBtn.disabled = true;
	scoreClear.disabled = true;
	decreaseCard.disabled = true;
	increaseCard.disabled = true;
	for (let i = 0; i < cards.length; i++) {
		cards[i].classList.remove("standBy");
		cards[i].classList.remove("pick");
		cards[i].classList.add("active");
		cards[i].style.pointerEvents = "auto";
		cards[i].onclick = userPick;
	}
}

// compares the player guess and display result
function gamePlay(guess) {
	if (guess == shinyCard) {
		let result = win;
		result();
		score++;
	} else {
		let result = lose;
		result();
	}
	playBtn.disabled = false;
	playBtn.innerHTML = "Try Again";
	scoreClear.disabled = false;
	decreaseCard.disabled = false;
	increaseCard.disabled = false;
	for (let i = 0; i < cards.length; i++) {
		cards[i].classList.remove("active");
		cards[i].classList.add("standBy");
		cards[i].style.pointerEvents = "none";
	}
	scoreDisplay.innerHTML = score;
}

function userPick(eventObj) {
	let userChoice = eventObj.target;
	let cardId = userChoice.id;
	let cardName = document.getElementById(cardId);
	cardName.classList.add("pick");
	gamePlay(cardId);
}

function init() {
	for (let i = 0; i < cards.length; i++) {
		cards[i].style.pointerEvents = "none";
		cards[i].classList.add("standBy");
		cards[i].innerHTML = i + 1;
	}
	playBtn.onclick = gameStart;
	scoreClear.onclick = scoreReset;
	increaseCard.onclick = createNewCard;
	decreaseCard.onclick = removeCard;
}

//adds a new card to the board
function createNewCard() {
	let cardList = document.getElementById("cards");
	let newCard = document.createElement("div");
	let cardId = "card-" + (cards.length + 1);
	if (playCards < maxCards) {
		newCard.setAttribute("id", cardId);
		newCard.setAttribute("name", "card");
		newCard.setAttribute("class", "cardPiece");
		newCard.classList.add("standBy");
		newCard.innerHTML = cards.length + 1;
		cardList.appendChild(newCard);
		playCards++;
	}
	scoreReset();
	
}

//removes the last added card
function removeCard() {
	let cardList = document.getElementById("cards");
	if (playCards > minCards) {
		cardList.removeChild(cardList.lastElementChild);
		playCards--;
	}
	scoreReset();
}

//changes current score to zero
function scoreReset() {
	score = 0;
	scoreDisplay.innerHTML = score;
	resultDisplay.innerHTML = "";
	for (let i = 0; i < cards.length; i++) {
		cards[i].classList.remove("active");
		cards[i].classList.remove("pick");
		cards[i].classList.add("standBy");
		cards[i].style.pointerEvents = "none";
	}
}

window.onload = init;
