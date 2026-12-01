const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");
const newJokeBtn = document.getElementById("new-joke");

async function testWithCatFact() {
  if (newJokeBtn) newJokeBtn.disabled = true;
  setupEl.textContent = "Loading...";
  punchlineEl.textContent = "";

  try {
    const response = await fetch("https://catfact.ninja/fact");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json();
    setupEl.textContent = data.fact;
    punchlineEl.textContent = "";
  } catch (error) {
    console.error(error);
    setupEl.textContent = "Couldn't load a joke";
  } finally {
    if (newJokeBtn) newJokeBtn.disabled = false;
  }
}

if (newJokeBtn) {
  newJokeBtn.addEventListener("click", testWithCatFact);
}

testWithCatFact();
