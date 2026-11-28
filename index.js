async function readFile() {
    const response = await fetch('./slova.txt');
    const content = await response.text();
    return content;
}

async function main() {
    const fileContent = await readFile();
    const words = fileContent.split("\n");

    let row = 0;
    let col = 0; 

    document.addEventListener("keyup", function (el) {
        getNthColInRow(row, col).querySelector("h1").innerText = el.key;

        col++;
        
        if (col >= 5) {
            if (row >= 5) {
                alert("game over");
            }

            row++;
            col = 0;
        }
    });
}

function getNthColInRow(row, n) {
    return (document.querySelectorAll(".matrix-row")[row]).querySelectorAll(".matrix-cell")[n];
}

document.addEventListener("DOMContentLoaded", function () {
    main();
});

const matrix = document.querySelector(".matrix");
for (let i = 0; i < 6; i++) {
    const row = document.createElement("div");
    row.classList.add("matrix-row");
    matrix.appendChild(row);
    for (let j = 0; j < 5; j++) {
        const cell = document.createElement("div");
        cell.classList.add("matrix-cell");
        row.appendChild(cell);
        const h1 = document.createElement("h1");
        cell.appendChild(h1);
    }
    matrix.appendChild(row);
}

const keyboardLayout = [
    ["Á", "Ä", "Č", "Ď", "É", "Í", "Ĺ", "Ľ", "Ň","Ó"],
    ["Ô", "Ŕ", "Š", "Ť", "Ú", "Ý", "Ž", "CH", "DZ", "DŽ"],
    ["Q", "W", "E", "R", "T", "Z", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["↵","Y", "X", "C", "V", "B", "N", "M","⌫"],
];

const keyboard = document.querySelector(".keyboard");

for (let i = 0; i < keyboardLayout.length; i++) {
    const row = document.createElement("div");
    row.classList.add("keyboard-row");
    for (let j = 0; j < keyboardLayout[i].length; j++) {
        const cell = document.createElement("div");
        cell.classList.add("keyboard-cell");
        cell.textContent = keyboardLayout[i][j];
        row.appendChild(cell);
    }
    keyboard.appendChild(row);
}