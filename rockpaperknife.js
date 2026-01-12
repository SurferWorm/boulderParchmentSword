
//====[ global vars ]====

var words = [
    'Boulder',
    'Parchment',
    'Sword'
];

var humanScore = "0";
var computerScore = "0";

//====[ functions ]====

function wordFilter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

function getComputerChoice(cpuChoice) {
    return cpuChoice[Math.floor(Math.random() * cpuChoice.length)];
}

function getHumanChoice(wordList) {
    var choice = "";
    var hyooman = prompt("pick your poisson: boulder, parchment, or s-word");
    hyooman = wordFilter(hyooman);
    for (var i = 0; i < wordList.length; i++) {
        if (hyooman === wordList[i])
            choice = wordList[i];
    }
    return choice;
}

function playRound(humanChoice, computerChoice) {
    while (humanChoice === "") {
        humanChoice = getHumanChoice(words);
    }
    var result = "";
    console.log(humanChoice + ", " + computerChoice);
    if (humanChoice === computerChoice) {
        result = 'Mortal and automata parry!';
    } else if (humanChoice === "Parchment" && computerChoice === "Boulder") {
        result = 'The mortal hides the boulder with the parchment';
        humanScore++;
    } else if (humanChoice === "Sword" && computerChoice === "Parchment") {
        result = 'The parchment shield of the automata rips under the might of the sword';
        humanScore++;
    } else if (humanChoice === "Boulder" && computerChoice === "Sword") {
        result = 'The mortal wields the boulder and crushes the automata sword';
        humanScore++;
    } else {
        result = 'The mortal is destroyed by the automata';
        computerScore++;
    }

    console.log(result);
    console.log(humanScore, computerScore)
}

function playGame() {
    for (var e = 0; e < 5; e++) {
        playRound(getHumanChoice(words), getComputerChoice(words));
    }
}

//====[ main code ]====

playGame();
