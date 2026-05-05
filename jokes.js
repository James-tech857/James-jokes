
// https:"//official-joke-api.appspot.com/random_joke

const idElement = document.getElementById('para'); 
const jokesContainer = document.getElementById('jokes'); 
const button = document.getElementById('btn');

async function getJokes() {
  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await response.json();
    
    idElement.textContent = `Jokes #${data.id}`;
    jokesContainer.textContent = `${data.setup} ... ${data.punchline}`;
  } catch (error) {
    console.error(error);
    jokesContainer.textContent = "Something is wrong somewhere!";
  }
}

  getJokes();
    button.addEventListener('click', getJokes);

