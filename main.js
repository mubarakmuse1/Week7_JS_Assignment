/* ============================================================
   Week 7 — Random Joke Generator
   ------------------------------------------------------------
   Fetch a joke from a real API and show it on the page.
   Click the button to load a new one.
   ============================================================ */

// The API endpoint that returns a random joke
const JOKE_URL =
  "https://v2.jokeapi.dev/joke/Programming?type=twopart&safe-mode";

// Grab the elements where the joke will go
const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");

/* Fetch a joke from the API */
async function fetchJoke() {
  setupEl.textContent = "Loading...";
  punchlineEl.textContent = "";

  try {
    const response = await fetch(JOKE_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch joke");
    }

    const joke = await response.json();

    if (joke.error) {
      throw new Error("The API returned an error");
    }

    displayJoke(joke);
    return joke;
  } catch (error) {
    console.error(error);
    setupEl.textContent = "Couldn't load a joke";
    punchlineEl.textContent = "";
  }
}

/* Display the joke on the page */
function displayJoke(joke) {
  setupEl.textContent = joke.setup;
  punchlineEl.textContent = joke.delivery;
}

/* Button event listener */
document.getElementById("new-joke").addEventListener("click", fetchJoke);

/* Load a joke when the page opens */
fetchJoke();
