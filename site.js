(() => {
  const qs = (s, root = document) => root.querySelector(s);
  const qsa = (s, root = document) => [...root.querySelectorAll(s)];
  const toggle = qs("[data-menu-toggle]");
  const nav = qs(".nav-links");
  toggle?.addEventListener("click", () => { nav?.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(nav?.classList.contains("open"))); });
  const searchToggle = qs("[data-search-toggle]");
  const drawer = qs("[data-search-drawer]");
  searchToggle?.addEventListener("click", () => drawer?.classList.toggle("open"));
  const hero = qs("[data-scenes]");
  if (hero) {
    const scenes = JSON.parse(hero.dataset.scenes);
    const image = qs("[data-hero-image]"), english = qs("[data-hero-english]"), heading = qs("[data-hero-title]"), description = qs("[data-hero-description]"), link = qs("[data-hero-link]");
    let current = 0;
    const show = index => { current = (index + scenes.length) % scenes.length; const item = scenes[current]; image.style.backgroundImage = `url('${item.image}')`; english.textContent = item.english; heading.replaceChildren(); item.title.split(/\r?\n/).forEach((line, i) => { if (i) heading.append(document.createElement("br")); const span = document.createElement("span"); span.textContent = line; if (i) span.className = "highlight-line"; heading.append(span); }); description.textContent = item.description; link.href = item.href; link.textContent = `${item.action} ↗`; qsa("[data-scene]").forEach((b, i) => b.classList.toggle("selected", i === current)); };
    qsa("[data-scene]").forEach(button => button.addEventListener("click", () => show(Number(button.dataset.scene))));
    qs("[data-scene-prev]")?.addEventListener("click", () => show(current - 1));
    qs("[data-scene-next]")?.addEventListener("click", () => show(current + 1));
  }
  const grid = qs("[data-product-grid]");
  if (grid) {
    const form = qs("[data-product-search]"), input = form?.querySelector("input"), cards = qsa("[data-title]", grid), empty = qs("[data-empty]");
    let category = new URLSearchParams(location.search).get("category") || "", query = new URLSearchParams(location.search).get("q") || "";
    if (input) input.value = query;
    const filter = () => { const needle = query.toLowerCase(); let visible = 0; cards.forEach(card => { const match = (!category || card.dataset.category === category) && (!needle || card.dataset.title.toLowerCase().includes(needle)); card.hidden = !match; if (match) visible++; }); empty.hidden = visible > 0; qsa("[data-category-filter]").forEach(b => b.classList.toggle("active", b.dataset.categoryFilter === category)); };
    form?.addEventListener("submit", event => { event.preventDefault(); query = input.value.trim(); filter(); history.replaceState(null, "", `${location.pathname}?${new URLSearchParams({ ...(category ? { category } : {}), ...(query ? { q: query } : {}) })}`); });
    qsa("[data-category-filter]").forEach(button => button.addEventListener("click", () => { category = button.dataset.categoryFilter; filter(); }));
    filter();
  }
})();
