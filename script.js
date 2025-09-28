let userScore = 0;
let compScore = 0;

const choices =document.querySelectorAll(".gola");
const msg = document.querySelector("#msg");
const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const getCompChoice = () =>{
    const option =["rock","paper","scissore"];
    const randIdx = Math.floor(Math.random() *3);
    return option[randIdx];
}

const drawGame = () => {
    console.log("Game was Draw.");
    msg.innerText= "Game was Draw. Play again."
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin , userChoice, compChoice) =>{
    if(userWin){
        // console.log("You win");
        userScore++;
        userScorepara.innerText=userScore;
        msg.innerText= `You Win! Your ${userChoice} brats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        // console.log("You lose");
        compScore++;
        compScorepara.innerText=compScore;
        msg.innerText= `You lose! ${compChoice} brats Your ${userChoice} `;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log("user Choice " , userChoice);
    const compChoice = getCompChoice();
    console.log("comp Choice", compChoice);

    if( userChoice===compChoice) {
        // Draw Game
        drawGame();
    }else{
        let userWin = true;
        if(userChoice=== "rock"){
            // paper, Scissors
            userWin = compChoice ==="paper"? false:true;
        }else if(userChoice=== "paper"){
            // rock,scissors
            userWin = compChoice ==="rock" ? false:true;
        }else{
            // rock, Paper
            userWin = compChoice === "rock" ? false:true; 
        }
        showWinner(userWin ,userChoice, compChoice);
    }

}

choices.forEach((gola) => {
    gola.addEventListener("click", () =>{
        const userChoice = gola.getAttribute("id");
        playGame(userChoice); 
    })
});
