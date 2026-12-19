/* Category filter for the project grid. */

const cards = [...document.querySelectorAll("#work-grid .card")];
const empty = document.getElementById("work-empty");

document.querySelector(".work__filter")?.addEventListener("change", (event) => {
  const value = event.target.value;
  let shown = 0;

  cards.forEach((card) => {
    const match = value === "all" || card.dataset.cat === value;
    card.hidden = !match;
    if (match) shown += 1;
  });

  empty.hidden = shown > 0;
});
