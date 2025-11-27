let boxes = document.querySelectorAll(".box")
let reset = document.querySelector("#restart")
let msg = document.querySelector("p")
let playerO = true;
let gameover = false;             //afteer winner found boxes should be disable

let winpatrn = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
]

boxes.forEach(box => {
    box.addEventListener("click", () => {
        if (playerO) {
            box.innerText = "O"
            playerO = false;

        }
        else {
            box.innerText = "X"
            playerO = true;

        }
        box.disabled = true;

        checkwinner();
        checkdraw()


    })
});


//Match Drawn
let checkdraw = () => {

    let allfilled = true;
    boxes.forEach(box => {
        if (box.innerText === "") {
            allfilled = false;
        }

    });
    if (!gameover && allfilled) {
        msgshow("Draw");
    }

}

//check for winner
let checkwinner = () => {
    for (let patrn of winpatrn) {
        pos1 = boxes[patrn[0]].innerText;
        pos2 = boxes[patrn[1]].innerText;
        pos3 = boxes[patrn[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {

            if (pos1 === pos2 && pos2 === pos3) {
                gameover = true;

                msgshow(pos1);
            }
        }
    }

}

//if winner found funcn  prints congratulations msg
msgshow = (pos) => {
    if (pos === "Draw") {
        msg.innerText = "Match Drawn"
    }
    else {
        msg.innerText = `Congratulations🎉! Winner : ${pos}`
    }
    msg.classList.add("printmsg")
    disabledallboxes();                       /* p is accessed through msg*/
    reset.style.display = "none";
    newgamebtn();

}

// Disabling boxes after winner is found
disabledallboxes = () => {
    if (gameover == true) {
        boxes.forEach(box => {
            box.disabled = true;

        });
    }
}



//button newgame 
newgamebtn = () => {
    let btn = document.createElement("button")
    btn.innerText = "New Game"
    msg.append(btn)
    btn.classList.add("newgame")
    //newgame button functionality 
    newgame = () => {
        btn.remove();
        msg.innerText = ""
        // msg.classList.remove("printmsg")(good practice)
        reset.style.display = "block";
        gameover = false;            //no winner yet
        playerO = true;            // game starts with O 
        boxes.forEach(box => {
            box.innerText = "";
            box.disabled = false;
        });
    }
    btn.addEventListener("click", newgame)

}

//functionality of restart button
Reset = () => {
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
        gameover = false;
        playerO = true;

    });
    msg.innerText = ""      //  msg.innerText = "" empties the entire <p> element → button (which is inside <p>) gets removed too!
    //msg.classList.remove("printmsg");     //no need to write but goodpractice for understanding
}

reset.addEventListener("click", Reset)
