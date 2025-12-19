const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// API URL: only inspirational quotes
const API_URL = "https://api.quotable.io/random?tags=inspirational";


// FALLBACK QUOTES
const fallbackQuotes = [
  { content: "Design is intelligence made visible.", author: "Alina Wheeler" },
  { content: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { content: "Make it work. Make it right. Make it fast.", author: "Kent Beck" }
];



function randomFallback() {
  return fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
}

async function fetchQuote() {
  quoteEl.textContent = "Loading...";
  authorEl.textContent = "";

  try {
    const res = await fetch(API_URL, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

    const data = await res.json();
    quoteEl.textContent = `"${data.content}"`;
    authorEl.textContent = `— ${data.author}`;
  } catch (err) {
    console.error("Failed to fetch quote from API:", err);
    const q = randomFallback();
    quoteEl.textContent = `"${q.content}"`;
    authorEl.textContent = `— ${q.author}`;
  }
}


  // EVENTS


newQuoteBtn.addEventListener("click", fetchQuote);
fetchQuote();

themeToggle.addEventListener("click", (e) => {
  const x = e.clientX;
  const y = e.clientY;

  body.style.setProperty("--x", `${x}px`);
  body.style.setProperty("--y", `${y}px`);

  body.classList.add("theme-animate");

  setTimeout(() => {
    body.classList.toggle("light");
    body.classList.toggle("dark");
  }, 200);

  setTimeout(() => {
    body.classList.remove("theme-animate");
  }, 700);
});
