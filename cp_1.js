const form = document.getElementById("feedback-form");
const feedbackDisplay = document.getElementById("feedback-display");
const comments = document.getElementById("comments");

const charCount = document.createElement("p");
charCount.id = "char-count";
charCount.textContent = "Characters: 0";
comments.insertAdjacentElement("afterend", charCount);

comments.addEventListener("input", () => {
    charCount.textContent = `Characters: ${comments.value.length}`;
});

form.addEventListener("mouseover", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        const tooltip = document.createElement("div");
        tooltip.textContent = `Enter you ${e.target.name}`;
        tooltip.className = "tooltip";
        tooltip.id = "tooltip";
        e.target.parentNode.appendChild(tooltip)
    }
});

form.addEventListener("mouseout", (e) => {
    const tooltip = document.getElementById("tooltip");
    if (tooltip) tooltip.remove();
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const comment = comments.value.trim();
    if (!name || !email || !comment) {
        alert("Please fill out all fields before submitting.");
        return;
    }

const newFeedback = document.createElement("p");
newFeedback.textContent = `${name} (${email}): ${comment}`;
feedbackDisplay.appendChild(newFeedback);
form.reset();
charCount.textContent = "Characters: 0";
});

document.body.addEventListener("click", () => {
    console.log("Backgorund clicked");
});

form.addEventListener("click", (e) => {
    e.stopPropagation();
});