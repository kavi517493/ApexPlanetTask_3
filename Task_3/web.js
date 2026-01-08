function checkAnswer(questionId, selectedAnswer) {
    const resultElement = document.getElementById("result-" + questionId);
    let isCorrect = false;
    if (questionId === 'q1') {
        if (selectedAnswer === 'CSS') isCorrect = true;
    } 
    else if (questionId === 'q2') {
        if (selectedAnswer === 'JavaScript') isCorrect = true;
    } 
    if (isCorrect) {
        resultElement.innerText = "Correct!";
        resultElement.style.color = "green";
    } else {
        resultElement.innerText = "Wrong answer. Try again.";
        resultElement.style.color = "red";
    }
}

async function getJoke() 
{
    const jokeContainer = document.getElementById("joke-display");
    jokeContainer.style.display = "block";
    jokeContainer.innerText = "Fetching your custom jokes...";
    try {
       const response = await fetch('jokes.json');
       const myJokes = await response.json();
       const randomIndex = Math.floor(Math.random() * myJokes.length);
       const selectedJoke = myJokes[randomIndex];
       jokeContainer.innerHTML = `
            <strong>${selectedJoke.setup}</strong><br><br>
            ${selectedJoke.punchline}
        `;

    } 
    catch (error) 
    {
        console.error(error);
        jokeContainer.innerText = "Error: Could not read jokes.json file.";
    }
}



