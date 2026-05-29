let currentIndex = 0;

const quoteSection = document.querySelector(".quote-section");
const quoteTextEl = document.getElementById("quote-text");
const authorEl = document.getElementById("author");
const nationalityEl = document.getElementById("nationality");
const achievementEl = document.getElementById("achievement");
const lifespanEl = document.getElementById("lifespan");
const btnPrev = document.getElementById("btn-prev");
const btnNextNav = document.getElementById("btn-next-nav");
const btnRandom = document.getElementById("btn-next");

function getRandomQuote(excludeId) {
  const pool =
    excludeId === null ? QUOTES : QUOTES.filter((q) => q.id !== excludeId);

  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}

function renderQuote(quote) {
  quoteTextEl.textContent = quote.text;
  authorEl.textContent = quote.author;
  nationalityEl.textContent = quote.nationality;
  achievementEl.textContent = quote.achievement;
  lifespanEl.textContent = quote.lifespan;
  currentIndex = QUOTES.findIndex((q) => q.id === quote.id);
}

function changeQuote(getNextQuote) {
  quoteSection.classList.add("is-fading");

  setTimeout(() => {
    const quote = getNextQuote();
    renderQuote(quote);
    quoteSection.classList.remove("is-fading");
  }, 200);
}

function showPrevQuote() {
  changeQuote(() => {
    const prevIndex = (currentIndex - 1 + QUOTES.length) % QUOTES.length;
    return QUOTES[prevIndex];
  });
}

function showNextQuote() {
  changeQuote(() => {
    const nextIndex = (currentIndex + 1) % QUOTES.length;
    return QUOTES[nextIndex];
  });
}

function showRandomQuote() {
  const excludeId = currentIndex >= 0 ? QUOTES[currentIndex].id : null;
  changeQuote(() => getRandomQuote(excludeId));
}

function init() {
  const startIndex = Math.floor(Math.random() * QUOTES.length);
  renderQuote(QUOTES[startIndex]);

  btnPrev.addEventListener("click", showPrevQuote);
  btnNextNav.addEventListener("click", showNextQuote);
  btnRandom.addEventListener("click", showRandomQuote);
}

document.addEventListener("DOMContentLoaded", init);
