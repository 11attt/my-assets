
let lowNumber = 1;
let highNumber = 21;
let score = 100;
let rewardType = "";
let currentNumber = 3;

function guess(choice) {
    let requested = Number(document.getElementById("request").value);;
    if (requested > score) {
    return;
}
    let nextNumber = Math.floor(
        Math.random() * (highNumber - lowNumber + 1)
    ) + lowNumber;

    let correct = false;

    if (choice === "higher" && nextNumber > currentNumber) {
        correct = true;
        rewardType = "medium";
    }
    else if (choice === "lower" && nextNumber < currentNumber) {
        correct = true;
        rewardType = "medium";

    }
    else if (choice === "same" && nextNumber === currentNumber) {
        correct = true;
        rewardType = "high"
    }

    if (correct) {
        console.log("the user is correct");
        if (rewardType == "high") {
            score *= 2;
        } else {
            score += requested;
        }
        document.getElementById("result").textContent =
            "Correct! The number was " + nextNumber;
    } else {
        console.log("the user is incorrect");
        score -= requested/2;
        document.getElementById("result").textContent =
            "Incorrect! The number was " + nextNumber;
    }

    currentNumber = nextNumber;

    document.getElementById("number").textContent =
        currentNumber;
    document.getElementById("scoreBoard").textContent =
        "Score: "+score;
}
