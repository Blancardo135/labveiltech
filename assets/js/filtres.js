// Filtres à facettes de la liste d'articles (JS vanilla, amélioration progressive).
// Règle : « ou » à l'intérieur d'une facette, « et » entre facettes.
// Facettes : Thème (catégorie, une par article) + Nature, Média, Périodicité, Émetteur, Mots-clés libres.
// Les nombres à côté de chaque case indiquent combien d'articles on obtiendrait en la cochant.
(function () {
  const zone = document.querySelector("[data-filtres]");
  const liste = document.querySelector("[data-articles]");
  if (!zone || !liste) return;

  const barre = document.querySelector("[data-filtres-barre]");
  const compteur = document.querySelector("[data-compteur]");
  const actifs = document.querySelector("[data-actifs]");
  const vide = document.querySelector("[data-vide]");
  const resets = document.querySelectorAll("[data-reset]");
  const resetPanneau = zone.querySelector("[data-reset]");
  const details = zone.querySelector("[data-filtres-details]");
  const badge = zone.querySelector("[data-nb-actifs]");
  const cases = Array.from(zone.querySelectorAll("input[type=checkbox][data-facette]"));
  const total = liste.children.length;

  const articles = Array.from(liste.children).map((el) => ({
    el,
    theme: el.dataset.categorie,
    tags: new Set(el.dataset.tags.split(" ").filter(Boolean)),
  }));

  // Valeurs cochées, par facette
  function selection() {
    const sel = new Map();
    for (const c of cases) {
      if (!c.checked) continue;
      if (!sel.has(c.dataset.facette)) sel.set(c.dataset.facette, new Set());
      sel.get(c.dataset.facette).add(c.value);
    }
    return sel;
  }

  function aLaValeur(art, facette, valeur) {
    return facette === "theme" ? art.theme === valeur : art.tags.has(valeur);
  }

  // L'article correspond-il à toutes les facettes cochées (sauf, éventuellement, une) ?
  function correspond(art, sel, sauf) {
    for (const [facette, valeurs] of sel) {
      if (facette === sauf) continue;
      let ok = false;
      for (const v of valeurs) if (aLaValeur(art, facette, v)) ok = true;
      if (!ok) return false;
    }
    return true;
  }

  function appliquer() {
    const sel = selection();
    let visibles = 0;
    for (const art of articles) {
      const ok = correspond(art, sel);
      art.el.hidden = !ok;
      if (ok) visibles++;
    }

    // Nombre d'articles obtenus si l'on coche chaque case
    for (const c of cases) {
      const f = c.dataset.facette;
      const nb = articles.filter((a) => correspond(a, sel, f) && aLaValeur(a, f, c.value)).length;
      const option = c.closest(".option");
      option.querySelector("[data-nb]").textContent = nb;
      c.disabled = nb === 0 && !c.checked;
      option.classList.toggle("is-vide", c.disabled);
    }

    const coches = cases.filter((c) => c.checked);
    compteur.textContent =
      coches.length === 0
        ? total + " articles"
        : visibles + (visibles > 1 ? " articles" : " article") + " sur " + total;
    vide.hidden = visibles > 0;
    resetPanneau.hidden = coches.length === 0;
    badge.hidden = coches.length === 0;
    badge.textContent = coches.length;

    // Pastilles des filtres actifs, chacune retirable
    actifs.replaceChildren(
      ...coches.map((c) => {
        const li = document.createElement("li");
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip chip-actif";
        b.textContent = c.dataset.label;
        b.setAttribute("aria-label", "Retirer le filtre " + c.dataset.label);
        b.addEventListener("click", () => {
          c.checked = false;
          appliquer();
          c.focus();
        });
        li.append(b);
        return li;
      })
    );
  }

  cases.forEach((c) => c.addEventListener("change", appliquer));
  resets.forEach((b) =>
    b.addEventListener("click", () => {
      cases.forEach((c) => (c.checked = false));
      appliquer();
    })
  );

  // Sur petit écran, le panneau commence replié
  if (window.matchMedia("(max-width: 900px)").matches) details.open = false;

  zone.hidden = false; // les filtres n'apparaissent que si le JS fonctionne
  barre.hidden = false;
  appliquer();
})();
