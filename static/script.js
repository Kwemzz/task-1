const form = document.getElementById("predictionForm");
const rightDiv = document.getElementById("rightdiv");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const data = {
        hours: document.getElementById("hours").value,
        att: document.getElementById("att").value,
        access: document.querySelector('input[name="access"]:checked').value,
        sleep: document.getElementById("sleep").value,
        score: document.getElementById("score").value,
        teacher: document.querySelector('input[name="teacher"]:checked').value
    };

    const response = await fetch("/predict",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(data)
    });

    const result = await response.json();

    rightDiv.classList.add("show");

    document.getElementById("predictedScore").textContent =
        result.prediction;

    document.getElementById("hoursOutput").textContent =
        data.hours;

    document.getElementById("attendanceOutput").textContent =
        data.att;

    document.getElementById("sleepOutput").textContent =
        data.sleep;

    document.getElementById("scoreOutput").textContent =
        data.score;

});