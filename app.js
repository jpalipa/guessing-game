const win = function() { resultDisplay.innerHTML = "You WIN!"; }
const lose = function() { resultDisplay.innerHTML = "You LOSE!"; }
const cards = document.getElementsByName("card");
const playBtn = document.getElementById("start");
const resultDisplay = document.getElementById("result");

let shinyCard;

function randomNumber() {
	let rand = Math.floor(Math.random() * cards.length);
	return rand;
}

function gameStart() {
	let card = randomNumber();
	let cardNum = card + 1;
	shinyCard = "card-" + cardNum;
	//console.log("gameSet: " + shinyCard);
	playBtn.disabled = true;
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
}




window.onload = init;
