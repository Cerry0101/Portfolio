const search = document.querySelector("#game-search");
const catalog = document.querySelector("#game-catalog");
const carousel = document.querySelector(".showcase-carousel");
const cards = Array.from(catalog.querySelectorAll(".showcase-card"));
const emptyMessage = document.querySelector(".showcase-empty");
const controls = document.querySelector(".showcase-controls");
const dots = document.querySelector(".showcase-dots");
const status = document.querySelector(".showcase-status");
let results = cards;
let selected = 0;

function searchableText(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR");
}

const entries = cards.map((card) => {
  const title = card.querySelector("h2").textContent;
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", title);
  dot.addEventListener("click", () => showSlide(results.indexOf(card)));
  dots.append(dot);
  return { card, title, dot, text: searchableText(card.querySelector(".showcase-info").textContent) };
});

function showSlide(index) {
  const total = results.length;
  selected = total ? (index + total) % total : 0;
  const current = results[selected];
  const previous = total > 2 ? results[(selected + total - 1) % total] : null;
  const next = total > 1 ? results[(selected + 1) % total] : null;

  for (const { card, dot, title } of entries) {
    const position = card === current ? "current" : card === previous ? "previous" : card === next ? "next" : "";
    card.dataset.position = position;
    card.hidden = !position;
    card.inert = card !== current;
    dot.hidden = !results.includes(card);
    dot.setAttribute("aria-current", String(card === current));
    if (card === current) status.textContent = `${title}, ${selected + 1} de ${total}`;
  }

  controls.hidden = total < 2;
  dots.hidden = total < 2;
  emptyMessage.hidden = total > 0;
  if (!total) status.textContent = "";
}

document.querySelector("#game-previous").addEventListener("click", () => showSlide(selected - 1));
document.querySelector("#game-next").addEventListener("click", () => showSlide(selected + 1));

carousel.addEventListener("keydown", (event) => {
  if (results.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;

  event.preventDefault();
  const focusedLink = catalog.contains(document.activeElement);
  showSlide(selected + (event.key === "ArrowLeft" ? -1 : 1));
  if (focusedLink) results[selected].querySelector("a").focus();
});

search.addEventListener("input", () => {
  const query = searchableText(search.value.trim());
  results = entries.filter(({ text }) => text.includes(query)).map(({ card }) => card);
  showSlide(0);
});

carousel.classList.add("is-interactive");
search.closest(".showcase-search").hidden = false;
showSlide(0);
