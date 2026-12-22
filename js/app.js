/* =========================================================
   MOTEUR DE LA PRÉSENTATION
   Transforme le contenu de slides.js en diapositives HTML
   et gère la navigation. Pas besoin de le modifier pour
   changer les textes.
   ========================================================= */
{
  const D = window.DECK;
  const $ = (id) => document.getElementById(id);

  // Typographie française automatique : espaces insécables avant « : ; ? ! » et dans
  // les nombres (1 878, 1,2 M€, 42 %), traits d'union insécables dans les noms propres
  // (Normandie-Seine, Bois-Guillaume) pour qu'ils ne soient jamais coupés en fin de ligne.
  const fr = (s) => s
    .replace(/ ([:;?!»])/g, "\u00a0$1")
    .replace(/([«≈]) /g, "$1\u00a0")
    .replace(/(\d) (?=\d{3}(?!\d)|M€|%|kWh|m²|t\b)/g, "$1\u00a0")
    .replace(/(\p{L})-(?=\p{Lu})/gu, "$1\u2011");

  // Tout texte venant de slides.js est échappé : il reste du texte, jamais du code.
  const esc = (s) => fr(String(s ?? "")).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tone = (t) => (["g", "e", "s", "r"].includes(t) ? " " + t : "");
  const num = (n) => (typeof n === "number" ? n.toLocaleString("fr-FR") : esc(n));
  const icon = (name, t) => `<span class="ic${tone(t)}" aria-hidden="true"><i class="fa-solid fa-${esc(name)}"></i></span>`;
  const mark = (m, t, size = "") => `<span class="mark${tone(t)}${size}" aria-hidden="true">${esc(m)}</span>`;
  const list = (items) => `<ul class="lst">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  const cols = (c) => (c ? c.split(/\s+/).map((x) => `minmax(0,${x})`).join(" ") : "");

  // ---------- Un rendu par type de bloc ----------
  const B = {
    text: (b) => `<p class="txt">${esc(b.text)}</p>`,

    thread: (b) => `<p class="thread">${esc(b.text)}</p>`,

    card: (b) => `<div class="card${b.style ? " " + esc(b.style) : ""}">
      ${b.icon || b.title ? `<div class="hd">${b.icon ? icon(b.icon, b.tone) : ""}${b.title ? `<h3>${esc(b.title)}</h3>` : ""}</div>` : ""}
      ${b.text ? `<p class="txt">${esc(b.text)}</p>` : ""}
      ${b.items ? list(b.items) : ""}
      ${b.checks ? b.checks.map((c) => `<div class="ir">${icon("check", "s")}<p>${esc(c)}</p></div>`).join("") : ""}
      ${b.ref ? `<p class="ref">${esc(b.ref)}</p>` : ""}
    </div>`,

    stat: (b) => `<div class="card stat"><p class="v">${esc(b.value)}</p><p class="txt">${esc(b.text)}</p></div>`,

    tiles: (b) => `<div class="tiles">${b.items.map((t) => B.stat(t)).join("")}</div>`,

    quote: (b) => `<div class="card deep quote">
      <p class="ref">${esc(b.label)}</p>
      <p class="q">${esc(b.text)}</p>
      <p>${esc(b.note)}</p>
    </div>`,

    steps: (b) => `<div class="steps">${b.items.map((s) => `<div class="step"><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></div>`).join("")}</div>`,

    table: (b) => `<div class="tbl"><table>
      <thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`,

    rows: (b) => `<div class="rows${b.center ? " center" : ""}${b.grid ? " grid2" : ""}">
      ${b.title ? `<h3>${esc(b.title)}</h3>` : ""}
      <div class="list">${b.items.map((it) => `<div class="ir">
        ${it.mark ? mark(it.mark, it.tone) : icon(it.icon, it.tone)}
        <div>${it.value ? `<p class="v">${esc(it.value)}</p>` : ""}<p>${esc(it.text)}</p></div>
      </div>`).join("")}</div>
      ${b.thread ? B.thread({ text: b.thread }) : ""}
    </div>`,

    chart: (b) => {
      const max = Math.max(...b.bars.map((x) => x.value));
      const label = `${b.title} : ${b.bars.map((x) => `${x.label} ${num(x.value)}`).join(", ")}`;
      return `<div class="card chart" role="img" aria-label="${esc(label)}">
        <p class="ct">${esc(b.title)}</p>
        <div class="bars">${b.bars.map((x) => `<div class="bc">
          <p class="bv">${num(x.value)}</p>
          <div class="bar${tone(x.tone)}" style="height:${Math.round((x.value / max) * 72)}%"></div>
          <p class="bl">${esc(x.label)}</p>
        </div>`).join("")}</div>
      </div>`;
    },

    alert: (b) => `<div class="card alert"><p class="v">${esc(b.value)}</p><p>${esc(b.text)}</p><p class="ref">${esc(b.cite)}</p></div>`,

    esg: (b) => `<div class="card esg">
      <div><h3>${esc(b.title)}</h3><p class="ref">${esc(b.note)}</p></div>
      <div class="pills">${b.pills.map((p) => `<span class="pill">${mark(p.mark, p.tone)}${esc(p.label)}</span>`).join("")}</div>
    </div>`,

    // Sommaire lu de haut en bas ; les étapes marquées group: true sont réunies dans un encadré
    toc: (b) => {
      const item = (t) => `<div class="ti">${mark(t.num, t.tone, " lg")}<div>
        <h3>${esc(t.title)}${t.tag ? `<span class="tag${tone(t.tone)}">${esc(t.tag)}</span>` : ""}</h3>
        <p class="txt">${esc(t.text)}</p></div></div>`;
      let html = "", grp = [];
      const flush = () => { if (grp.length) html += `<div class="tgrp"><p class="tgl">${esc(b.group)}</p>${grp.join("")}</div>`; grp = []; };
      b.items.forEach((t) => { if (t.group) grp.push(item(t)); else { flush(); html += item(t); } });
      flush();
      return `<div class="toc">${html}</div>`;
    },

    links: (b) => `<ul class="links${b.cols === 2 ? " two" : ""}">${b.items.map((l) => `<li>${/^https:\/\//.test(l.url || "")
      ? `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.text)}</a>`
      : esc(l.text)}</li>`).join("")}</ul>`,
  };

  // ---------- Une diapositive ----------
  const total = D.slides.length;
  const label = (i) => `aria-roledescription="diapositive" aria-label="${i + 1} sur ${total}"`;

  const cover = (s, i) => `<section class="slide dark cover" id="${esc(s.id)}" ${label(i)}>
    <div class="frame">
      <div class="cv">
        <div class="orbs" aria-hidden="true"><span class="orb e">E</span><span class="orb s">S</span><span class="orb g">G</span></div>
        ${s.eyebrow ? `<p class="eyebrow">${esc(s.eyebrow)}</p>` : ""}
        <h1>${esc(s.title)}</h1>
        ${s.subtitle ? `<p class="sub">${esc(s.subtitle)}</p>` : ""}
        ${s.byline ? `<p class="by">${s.byline.map((l, k) => (k === 0 ? `<b>${esc(l)}</b>` : esc(l))).join("<br>")}</p>` : ""}
      </div>
    </div>
  </section>`;

  const content = (s, i) => {
    const k = s.kicker ? `<p class="kick">${s.kicker.mark ? mark(s.kicker.mark, s.kicker.tone) : ""}<span>${esc(s.kicker.label)}</span></p>` : "";
    const rows = (s.rows || []).map((r) => {
      const cls = `row${r.grow ? " grow" : ""}${r.end ? " end" : ""}${r.mid ? " mid" : ""}`;
      const c = cols(r.cols) || r.blocks.map(() => "minmax(0,1fr)").join(" ");
      return `<div class="${cls}" style="--cols:${esc(c)}">${r.blocks.map((b) => (B[b.type] || B.text)(b)).join("")}</div>`;
    }).join("");
    return `<section class="slide" id="${esc(s.id)}" ${label(i)}>
      <div class="frame">
        ${k}
        <h2 class="title">${esc(s.title)}</h2>
        ${rows}
        ${s.source ? `<p class="src">${esc(s.source)}</p>` : ""}
      </div>
      <p class="foot">${esc(D.footer)}</p>
    </section>`;
  };

  const deck = $("deck");
  deck.innerHTML = D.slides.map((s, i) => (s.layout === "cover" ? cover(s, i) : content(s, i))).join("");
  const slides = [...deck.querySelectorAll(".slide")];

  // ---------- Navigation ----------
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let cur = 0;

  const update = (i) => {
    cur = i;
    $("count").textContent = `${i + 1} / ${total}`;
    $("bar").style.width = `${((i + 1) / total) * 100}%`;
    $("prev").disabled = i === 0;
    $("next").disabled = i === total - 1;
    $("notesText").textContent = D.slides[i].notes || "Pas de notes pour cette diapositive.";
    slides.forEach((el, k) => { el.inert = k !== i; });
    try { history.replaceState(null, "", "#" + D.slides[i].id); } catch (e) { /* adresse non modifiable ici */ }
  };

  const go = (i, smooth = true) => {
    const n = Math.max(0, Math.min(total - 1, i));
    deck.scrollTo({ left: n * deck.clientWidth, behavior: smooth && !reduce.matches ? "smooth" : "auto" });
    update(n);
  };

  let raf = 0;
  deck.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const i = Math.round(deck.scrollLeft / deck.clientWidth);
      if (i !== cur && i >= 0 && i < total) update(i);
    });
  });

  const toggleNotes = () => {
    const n = $("notes");
    n.hidden = !n.hidden;
    $("btnNotes").setAttribute("aria-pressed", String(!n.hidden));
  };

  const full = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (e) {
      $("btnFull").textContent = "Indisponible ici";
      setTimeout(() => { $("btnFull").textContent = "Plein écran"; }, 2500);
    }
  };

  $("prev").addEventListener("click", () => go(cur - 1));
  $("next").addEventListener("click", () => go(cur + 1));
  $("btnNotes").addEventListener("click", toggleNotes);
  $("btnFull").addEventListener("click", full);
  document.addEventListener("fullscreenchange", () => {
    $("btnFull").textContent = document.fullscreenElement ? "Quitter" : "Plein écran";
  });

  addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t && t.tagName === "BUTTON" && (e.key === " " || e.key === "Enter")) return;
    if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(total - 1); }
    else if (e.key === "n" || e.key === "N") toggleNotes();
    else if (e.key === "f" || e.key === "F") full();
  });

  // Garder la même diapositive quand la fenêtre change de taille
  const ro = new ResizeObserver(() => deck.scrollTo({ left: cur * deck.clientWidth }));
  ro.observe(deck);

  // Ouvrir à la diapositive de l'adresse (#sommaire, #mission…)
  const fromHash = () => D.slides.findIndex((s) => s.id === decodeURIComponent(location.hash.slice(1)));
  addEventListener("hashchange", () => { const i = fromHash(); if (i >= 0 && i !== cur) go(i); });
  const start = fromHash();
  requestAnimationFrame(() => go(start >= 0 ? start : 0, false));
}
