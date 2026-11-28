const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "Dark Mode";
    } else {
        themeToggle.textContent = "Light Mode";
    }
});
const racingTips = [
    "Focus on consistency before speed.",
    "Brake in a straight line before turning.",
    "Look toward the corner exit.",
    "Apply throttle smoothly when exiting corners.",
    "Practice trail braking to improve corner entry."
];

let tipIndex = 0;

const tipButton = document.getElementById("tip-button");
const racingTip = document.getElementById("racing-tip");

tipButton.addEventListener("click", function () {
    racingTip.textContent = racingTips[tipIndex];

    tipIndex = (tipIndex + 1) % racingTips.length;
});
const goalInput = document.getElementById("goal-input");
const addGoal = document.getElementById("add-goal");
const goalsList = document.getElementById("goals-list");

// Change input color while typing
goalInput.addEventListener("input", function () {
    if (goalInput.value.trim() !== "") {
        goalInput.style.borderColor = "#22c55e";
    } else {
        goalInput.style.borderColor = "#ffcc42";
    }
});

// Add a new goal
addGoal.addEventListener("click", function () {
    const goal = goalInput.value.trim();

    if (goal === "") {
        return;
    }

    const listItem = document.createElement("li");
    listItem.textContent = goal;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "remove-goal";

    removeButton.addEventListener("click", function () {
        listItem.remove();
    });

    listItem.appendChild(removeButton);
    goalsList.appendChild(listItem);

    goalInput.value = "";
    goalInput.style.borderColor = "#ffcc42";
});