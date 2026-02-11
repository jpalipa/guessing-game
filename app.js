// guessing game code
const displayMatch = document.getElementById("match");
const displayMiss = document.getElementById("miss");
const displayTries = document.getElementById("tries");
const displayMsg = document.getElementById("message");
const guessInput = document.getElementsByName("guess");
const guessBtn = document.getElementById("guess-btn");
const blocks = document.getElementsByClassName("block");
let answer = ["Red", "Blue", "Yellow", "Green"];
let playerGuess = [];
let tries = 5;

function createAnswerKey() {
	answer = answer.sort(function(){return 0.5 - Math.random()});
}

function createOptions(answer) {
	for (let i = 0; i < guessInput.length; i++) {
		let choices = document.getElementById(guessInput[i].id);
		for (let o = 0; o < answer.length; o++) {
			let opt = document.createElement("option");
			opt.value = answer[o];
			opt.innerHTML = answer[o];
			choices.appendChild(opt);
		}
	}
}

function enterGuess() {
	playerGuess = [];
	for (let i = 0; i < guessInput.length; i++) {
		let guessVal = guessInput[i].value;
		playerGuess.push(guessInput[i].value);
	}
	compareArrays(answer, playerGuess);
}

function compareArrays(answer, guess) {
	let correct = 0;
	let wrong = 0;
	
	for (let i = 0; i < answer.length; i++) {
		if (guess[i] == answer[i]) {
			correct++
		} else {
			wrong++;
		}
	}
	tries--;
	showResults(correct, wrong, tries);
}

function colorBlocks() {
	for (let b = 0; b < blocks.length; b++) {
		blocks[b].style.backgroundColor = answer[b];
	}
}

function showResults(match, miss, tries) {
	displayMatch.innerHTML = match;
	displayMiss.innerHTML = miss;
	displayTries.innerHTML = tries;
	if (tries == 0 && match != answer.length) {
		displayMsg.innerHTML = "You Lose";
		guessBtn.style.pointerEvents = "none";
		colorBlocks();
	} else if (match == answer.length) {
		displayMsg.innerHTML = "You Win";
		guessBtn.style.pointerEvents = "none";
		colorBlocks();
	}
}

function init() {
	createOptions(answer);
	createAnswerKey();
	guessBtn.onclick = enterGuess;
	displayTries.innerHTML = tries;
}

window.onload = init();
