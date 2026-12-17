
// Get saved capsules from Local Storage
let capsules = JSON.parse(localStorage.getItem("capsules")) || [];


// Function to save a message
function saveMessage() {

    const message = document.getElementById("message").value.trim();
    const date = document.getElementById("unlockDate").value;

    // Check empty fields
    if (!message || !date) {
        alert("Please enter a message and date!");
        return;
    }

    // Check whether selected date is in the future
    const selectedDate = new Date(date + "T00:00:00");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate <= today) {
        alert("Please select a future date!");
        return;
    }

    // Add message to capsules
    capsules.push({
        message: message,
        date: date
    });

    // Save capsules in Local Storage
    localStorage.setItem("capsules", JSON.stringify(capsules));

    // Clear input fields
    document.getElementById("message").value = "";
    document.getElementById("unlockDate").value = "";

    // Display saved capsules
    displayCapsules();

    alert("Your message has been sealed!");
}


// Function to display saved capsules
function displayCapsules() {

    const container = document.getElementById("capsuleList");

    container.innerHTML = "";

    capsules.forEach((item, index) => {

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const revealDate = new Date(item.date + "T00:00:00");

        const div = document.createElement("div");
        div.className = "capsule";

        const heading = document.createElement("h3");
        heading.textContent = "📦 Time Capsule " + (index + 1);

        const dateText = document.createElement("p");
        dateText.textContent = "Reveal date: " + item.date;

        const status = document.createElement("p");

        if (revealDate <= today) {
            status.textContent = "🔓 " + item.message;
        } else {
            status.textContent = "🔒 Your message is still sealed!";
        }

        div.append(heading, dateText, status);

        container.appendChild(div);
    });
}


// Display saved capsules when application opens
displayCapsules();


// Register Service Worker for PWA
if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./service-worker.js")

            .then(() => {
                console.log("Service Worker registered successfully!");
            })

            .catch((error) => {
                console.log("Service Worker registration failed:", error);
            });

    });
}
