const win = function() { resultDisplay.innerHTML = "You WIN!"; }
const lose = function() { resultDisplay.innerHTML = "You LOSE!"; }
const cards = document.getElementsByName("card");
const playBtn = document.getElementById("start");
const decreaseCard = document.getElementById("decreaseCard");
const increaseCard = document.getElementById("increaseCard");
const resultDisplay = document.getElementById("result");

let shinyCard;
let playCards = 2;
const minCards = 2;
const maxCards = 5;

function randomNumber() {
	let rand = Math.floor(Math.random() * cards.length);
	return rand;
}

function gameStart() {
	let card = randomNumber();
	let cardNum = card + 1;
	shinyCard = "card-" + cardNum;
	console.log("gameSet: " + shinyCard);
	playBtn.disabled = true;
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

function gamePlay(guess) {
	//console.log("gamePlay: " + shinyCard);
	//console.log("guess: " + guess);
	if (guess == shinyCard) {
		let result = win;
		result();
	} else {
		let result = lose;
		result();
	}
	playBtn.disabled = false;
	playBtn.innerHTML = "Try Again";
	decreaseCard.disabled = false;
	increaseCard.disabled = false;
	for (let i = 0; i < cards.length; i++) {
		cards[i].classList.remove("active");
		cards[i].classList.add("standBy");
		cards[i].style.pointerEvents = "none";
	}
}

function userPick(eventObj) {
	let userChoice = eventObj.target;
	let cardId = userChoice.id;
	let cardName = document.getElementById(cardId);
	cardName.classList.add("pick");
	//console.log("userPick: " + cardId);
	gamePlay(cardId);
}


function init() {
	//console.log(cards);
	
	for (let i = 0; i < cards.length; i++) {
		cards[i].style.pointerEvents = "none";
		cards[i].classList.add("standBy");
		cards[i].innerHTML = i + 1;
	}
	playBtn.onclick = gameStart;
	increaseCard.onclick = createNewCard;
	decreaseCard.onclick = removeCard;
}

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
		console.log(cards);
		playCards++;
	}
	console.log(playCards);
}

function removeCard() {
	let cardList = document.getElementById("cards");
	if (playCards > minCards) {
		cardList.removeChild(cardList.lastElementChild);
		console.log(cardList);
		playCards--;
	}
	console.log(playCards);
}


window.onload = init;
