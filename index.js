let x = 0;
let board = new Array(9).fill(null);

const boxes = document.querySelectorAll(".Box");

function clicked(id) {

    if (board[id] !== null) {
        return;
    }

    if (x === 0) {
        board[id] = 0;
        boxes[id].textContent = "O";
        x = 1;
    } else {
        board[id] = 1;
        boxes[id].textContent = "X";
        x = 0;
    }
}

boxes.forEach(box => {
    box.addEventListener("click", function () {
        clicked(this.dataset.id);
    });
});
