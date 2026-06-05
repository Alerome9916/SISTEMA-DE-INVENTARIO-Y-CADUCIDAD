const filter = document.getElementById("category-filter");
const grid = document.getElementById("news-grid");
const emptyState = document.getElementById("empty-state");

if (filter && grid) {
  const cards = [...grid.querySelectorAll(".card")];

  filter.addEventListener("change", () => {
    const value = filter.value;
    let visible = 0;

    cards.forEach((card) => {
      const match = value === "all" || card.dataset.category === value;
      card.classList.toggle("hidden", !match);
      if (match) visible += 1;
    });

    emptyState?.classList.toggle("hidden", visible > 0);
  });
}
