console.log("Script loaded!");

const form = document.getElementById("predictionForm");
const rightDiv = document.getElementById("rightdiv");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    console.log("Form submitted");

    const data = {
        hours: document.getElementById("hours").value,
        att: document.getElementById("att").value,
        access: document.querySelector('input[name="access"]:checked').value,
        sleep: document.getElementById("sleep").value,
        score: document.getElementById("score").value,
        teacher: document.querySelector('input[name="teacher"]:checked').value
    };

    console.log("Data being sent:", data);

    const response = await fetch("/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    console.log("Response:", response);

    const result = await response.json();

    console.log("Prediction received:", result);

    rightDiv.classList.add("show");

    document.getElementById("predictedScore").textContent = result.prediction;

    document.getElementById("hoursOutput").textContent = data.hours;
    document.getElementById("attendanceOutput").textContent = data.att;
    document.getElementById("sleepOutput").textContent = data.sleep;
    document.getElementById("scoreOutput").textContent = data.score;
});