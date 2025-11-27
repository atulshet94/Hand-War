alert("Welcome to Hand War! Let’s see who’s the champion!");
do {
  rounds = parseInt(prompt("Enter number of rounds (ex: 3, 5, 7, 9, 11...)"), 10);
} while (isNaN(rounds) || rounds % 2 === 0 || rounds <= 0);
alert("Are you ready?! Hand War begins!");

let userScore = 0;
let botScore = 0;
let winningScore = Math.floor((rounds/2)+1);

const choices = document.querySelectorAll(".minbox");
let userPoint = document.querySelector("#userpoints");
let botPoint = document.querySelector("#botpoints");
let motions = document.querySelectorAll(".motion");
const winner = document.querySelector(".result");
let replay = document.querySelector("#replay");
let exit = document.querySelector("#exit");
const userHand = document.querySelector("#userhand");
const botHand = document.querySelector("#bothand");
const modeSelect = document.getElementById("modeSelect");
const Body = document.querySelector("body");
const P = document.querySelectorAll(".font-color");
const display = document.querySelector(".display-result");

Body.style.backgroundImage =
  "repeating-linear-gradient(to right, rgb(36, 14, 147), rgb(193, 28, 28))";

modeSelect.addEventListener("change", (e) => {
    if (e.target.value === "light") {
        Body.style.backgroundImage ="repeating-linear-gradient(to right, rgba(202, 227, 13, 1), rgba(18, 210, 227, 1))";
        P.forEach((el) => {
            el.style.color = "rgba(0,0,0,1)";
        });
        display.style.color = "#1C1C1C";
    } 
    else if (e.target.value === "dark") {
        Body.style.backgroundImage ="repeating-linear-gradient(to right, rgb(36, 14, 147), rgb(193, 28, 28))";
        P.forEach((el) => {
            el.style.color = "rgba(255,255,255,1)";
        });
        display.style.color = "#FFD700";
    }
});

const randomChoice = () => {
    const options = ["rock" , "paper" , "scissors"];
    const idx = Math.floor(Math.random()*3);
    return options[idx];
};

let gameActive = true;

choices.forEach((choice) =>{
    choice.addEventListener("dblclick", () =>{
        if (!gameActive) return;

        const userChoice = choice.getAttribute("id");
        userHand.style.backgroundImage = `url('userrock.png')`;
        botHand.style.backgroundImage = `url('botrock.png')`;
        gamePlay(userChoice);
    });
});

function setUserHand(choice) {
    userHand.style.backgroundImage = `url('user${choice}.png')`;
}

function setBotHand(choice) {
    botHand.style.backgroundImage = `url('bot${choice}.png')`;
}

const gamePlay = (userChoice) => {

    console.log(`${userChoice} is clicked.`);
   

    const botChoice = randomChoice();
    console.log(`${botChoice} is clicked.`);
    
    [userHand, botHand].forEach(hand => hand.classList.add("bounce"));

    userHand.addEventListener("animationend", () => {
        [userHand, botHand].forEach(hand => hand.classList.remove("bounce"));

        setUserHand(userChoice);
        setBotHand(botChoice);

        if (userChoice === botChoice) {
            console.log("Game is Draw");
        }
        else{
            let userWin = true;
            if(userChoice === "rock"){
                userHand.style.backgroundImage = 
                userWin = botChoice === "paper" ? false : true ;
            }
            else if(userChoice === "paper"){
                userWin = botChoice === "scissors" ? false : true ;
            }
            else{
                userWin = botChoice === "rock" ? false : true;
            }
        points(userWin);
        }
        // setTimeout(() => {
        //     setUserHand("rock");
        //     setBotHand("rock");
        // }, 1000);
    }, { once: true });
};

const points = (userWin) =>{
    if(userWin){
        userScore++;
        userPoint.innerText = userScore;
        console.log("point to user.");
    }
    else{
        botScore++;
        botPoint.innerText = botScore;
        console.log("point to bot");
    }
    checkWinner();
};

const checkWinner = () => {
    if(userScore === winningScore){
        console.log("Congragulation you Win!");
        display.innerText = "Congratulations, you unlocked the victory!";
        gameActive = false;
        // restart();
    }
    else if(botScore === winningScore){
        console.log("You lost!");
        display.innerText = "Game Over – better luck next round!";
        gameActive = false;
        // restart();
    }
};

const restart = () => {
    userScore = 0;
    botScore = 0;
    userPoint.innerText = 0;
    botPoint.innerText = 0;
    display.innerText = "";
    gameActive = true;
};

replay.addEventListener("click", () =>{
    replay.style.animation = "rotate 0.5s alternate-reverse";
    userHand.style.backgroundImage = `url('userrock.png')`;
    botHand.style.backgroundImage = `url('botrock.png')`;
    replay.addEventListener("animationend", () => {
        replay.style.animation = "";
    }, { once: true });
    restart();
});

exit.addEventListener("click", () =>{
    location.reload();
});

