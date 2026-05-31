let boxes= document.querySelectorAll(".box");
let resetBtn= document.querySelector("#reset-btn");
let newGameBtn= document.querySelector("#new-btn");
let msgContainer= document.querySelector(".msg-container");
let msg= document.querySelector("#msg");

const player1Cards= document.querySelectorAll("#player1-cards .symbol-card");
const player2Cards= document.querySelectorAll("#player2-cards .symbol-card");
const startBtn= document.querySelector("#start-btn");
const turnIndicator= document.querySelector("#turn-indicator");

let player1Symbol = "";
let player2Symbol = "";
let currentPlayer = 1;

let gameStarted = false;


player1Cards.forEach(card => {

    card.addEventListener("click", () => {

    if(gameStarted){
    alert("Reset the game to change symbols.");
    return;
    }

    player1Cards.forEach(btn =>
        btn.classList.remove("selected")
    );

    card.classList.add("selected");

    player1Symbol = card.innerText;
});

});

player2Cards.forEach(card => {

    card.addEventListener("click", () => {

    if(gameStarted){
    alert("Reset the game to change symbols.");
    return;
    }

    player2Cards.forEach(btn =>
        btn.classList.remove("selected")
    );

    card.classList.add("selected");

    player2Symbol = card.innerText;
});

});

const winPatterns= [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame = () => {

    gameStarted = false;

    currentPlayer = 1;

    player1Symbol = "";
    player2Symbol = "";

    enableBoxes();

    msgContainer.classList.add("hide");

    turnIndicator.innerText = "";

    player1Cards.forEach(card =>
        card.classList.remove("selected")
    );

    player2Cards.forEach(card =>
        card.classList.remove("selected")
    );
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if(player1Symbol === "" || player2Symbol === ""){
            alert("Start the game first");
            return;
        }

        if(currentPlayer === 1){

            box.innerText = player1Symbol;

            currentPlayer = 2;

            turnIndicator.innerText =
                `Player 2's Turn (${player2Symbol})`;

        }
        else{

            box.innerText = player2Symbol;

            currentPlayer = 1;

            turnIndicator.innerText =
                `Player 1's Turn (${player1Symbol})`;
        }

        box.disabled = true;

        checkWinner();
    });
});

const disableBoxes = ()=> {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = ()=> {
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
};

const showWinner = (winner) => {
    msg.innerText =`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner= () => {
    for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if(pos1Val !="" && pos2Val !="" && pos3Val !=""){
        if(pos1Val === pos2Val && pos2Val === pos3Val){
            showWinner(pos1Val);
        }    
    }
    }
};

const startGame = () => {

    gameStarted = true;

    currentPlayer = 1;

    enableBoxes();

    msgContainer.classList.add("hide");

    turnIndicator.innerText =
    `Player 1's Turn (${player1Symbol})`;
};

startBtn.addEventListener("click", () => {

    if(player1Symbol === "" ||
       player2Symbol === ""){
        alert("Both players must choose a symbol");
        return;
    }

    if(player1Symbol === player2Symbol){
        alert("Choose different symbols");
        return;
    }

    startGame();
});


newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

