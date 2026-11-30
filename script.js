
// Shows or hides additional information about an event
function toggleInfo(eventId) {

    // Find the paragraph containing the extra information
    let info = document.getElementById(eventId);

    // Check if the information is currently hidden
    if (info.style.display === "none") {

        // Show the information
        info.style.display = "block";

    } else {

        // Hide the information
        info.style.display = "none";

    }
}
function checkAnswers() {
    // Example: Check the answer for question 1
    let answer1 = document.getElementById("question1").value;
    if (answer1 === "1929") {
        alert("Question 1 is correct!");
    } else {
        alert("Question 1 is incorrect.");
    }
    // Example: Check the answer for question 2
    let answer2 = document.getElementById("question2").value;
    if (answer2 === "1941") {
        alert("Question 2 is correct!");
    } else {
        alert("Question 2 is incorrect.");
    }
    // Example: Check the answer for question 3
    let answer3 = document.getElementById("question3").value;
    if (answer3 === "1865") {
        alert("Question 3 is correct!");
    } else {
        alert("Question 3 is incorrect.");
    }               
    // Example: Check the answer for question 4
    let answer4 = document.getElementById("question4").value;
    if (answer4 === "1903") {
        alert("Question 4 is correct!");
    } else {
        alert("Question 4 is incorrect.");
    }
    // Example: Check the answer for question 5
    let answer5 = document.getElementById("question5").value;
    if (answer5 === "1861") {
        alert("Question 5 is correct!");
    } else {
        alert("Question 5 is incorrect.");
    }
    // Example: Check the answer for question 6
    let answer6 = document.getElementById("question6").value;
    if (answer6 === "1920") {
        alert("Question 6 is correct!");
    } else {
        alert("Question 6 is incorrect.");
    }
    // Example: Check the answer for question 7
    let answer7 = document.getElementById("question7").value;
    if (answer7 === "1914") {
        alert("Question 7 is correct!");
    } else {
        alert("Question 7 is incorrect.");
    }
    // Example: Check the answer for question 8
    let answer8 = document.getElementById("question8").value;
    if (answer8 === "1865") {
        alert("Question 8 is correct!");
    } else {
        alert("Question 8 is incorrect.");
    }
    // Example: Check the answer for question 9
    let answer9 = document.getElementById("question9").value;
    if (answer9 === "1939") {
        alert("Question 9 is correct!");
    } else {
        alert("Question 9 is incorrect.");
    }
    // Example: Check the answer for question 10
    let answer10 = document.getElementById("question10").value;
    if (answer10 === "1898") {
        alert("Question 10 is correct!");
    } else {
        alert("Question 10 is incorrect.");
    }
}