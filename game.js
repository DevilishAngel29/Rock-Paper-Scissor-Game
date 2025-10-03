    let humanScore = 0;
    let computerScore = 0;

function getComputerChoice(){
    const choice = ["rock", "paper", "scissor"];
    let random = Math.floor(Math.random()*3);
    return choice[random];
}

function getHumanChoice(){
    let humanChoice = prompt("Enter you choice (rock/paper/scissor)");
    return humanChoice;
}

function playRound(humanChoice,computerChoice){
    if(computerChoice == "rock" && humanChoice.toLowerCase()=="paper"){
        console.log("You Won! Paper beats Rock");
        humanScore++;
    }
    else if(computerChoice == "paper" && humanChoice.toLowerCase()=="scissor"){
        console.log("You Won! Scissor beats Paper");
        humanScore++;
    }
    else if(computerChoice == "scissor" && humanChoice.toLowerCase()=="rock"){
        console.log("You Won! rock beats scissor");
        humanScore++;
    }

    else if(computerChoice == "paper" && humanChoice.toLowerCase()=="rock"){
        console.log("You Lose! Paper beats Rock");
        computerScore++;
    }
    else if(computerChoice == "scissor" && humanChoice.toLowerCase()=="paper"){
        console.log("You Lose! Scissor beats Paper");
        computerScore++;
    }
    else if(computerChoice == "rock" && humanChoice.toLowerCase()=="scissor"){
        console.log("You Lose! rock beats scissor");
        computerScore++;
    }else{
        console.log("Its a Tie");
    }
}

function playGame(){

    for(let i=0;i<5;i++){
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection,computerSelection);
    }


    if(humanScore>computerScore){
        console.log("You Win!!");
    }else{
        console.log("You Lose!!");
    }

}

alert(playGame());

