
let lowNumber = 1;
let highNumber = 21;

let currentNumber = 3;

function guess(choice) {
    let nextNumber = Math.floor(
        Math.random() * (highNumber - lowNumber + 1)
    ) + lowNumber;

    let correct = false;

    if (choice === "higher" && nextNumber > currentNumber) {
        correct = true;
    }
    else if (choice === "lower" && nextNumber < currentNumber) {
        correct = true;
    }
    else if (choice === "same" && nextNumber === currentNumber) {
        correct = true;
    }

    if (correct) {
        console.log("the user is correct");

        document.getElementById("result").textContent =
            "Correct! The number was " + nextNumber;
    } else {
        console.log("the user is incorrect");

        document.getElementById("result").textContent =
            "Incorrect! The number was " + nextNumber;
    }

    currentNumber = nextNumber;

    document.getElementById("number").textContent =
        currentNumber;
}
