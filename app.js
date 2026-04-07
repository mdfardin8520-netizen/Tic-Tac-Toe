let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resestBtn");
let NewGame = document.querySelector("#newBtn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg")
let turnO = true;

const winningPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];
const resetgame = () => {
    turnO = true;
    enableboxes();
    msgcontainer.classList.add("hide");

}
boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if (turnO){
           box.innerText = "O";
           turnO = false;
        }else{
           box.innerText = "X";
           turnO = true;

        }
        box.disabled = true;
        checkwinner();
    });
});

const disablboxes = () =>{
    for(let box of boxes ){
        box.disabled = true;
    };
};

const enableboxes = () =>{
    for(let box of boxes ){
        box.disabled = false;
        box.innerText = "";
    };
};

const showinner = (winner) => {
    msg.innerText =`Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disablboxes();
};

const checkwinner = () => {
     for(let pattern of winningPatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != "") {
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("winner", pos1val);
                showinner(pos1val);
            }
        }
     };
};

newBtn.addEventListener("click", resetgame);
resetBtn.addEventListener("click", resetgame);