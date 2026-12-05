{
document.documentElement.classList.remove("no-js");
const WA = "243000000000"; // À REMPLACER par le vrai numéro WhatsApp Business (sans + ni espaces)
const $ = id => document.getElementById(id);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* liens WhatsApp */
document.querySelectorAll(".wa-link").forEach(a => { a.href = "https://wa.me/" + WA; a.target = "_blank"; a.rel = "noopener"; });
$("yr").textContent = new Date().getFullYear();

/* nav : ombre, barre de progression, lien actif */
const nav = $("nav"), prog = $("prog");
const links = [...document.querySelectorAll("nav ul a")];
addEventListener("scroll", () => {
  const h = document.documentElement;
  nav.classList.toggle("sc", h.scrollTop > 10);
  prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  let cur = "";
  for (const a of links) { const s = document.querySelector(a.hash); if (s && s.getBoundingClientRect().top < 120) cur = a.hash; }
  links.forEach(a => a.classList.toggle("on", a.hash === cur));
}, { passive: true });

/* mot qui tourne */
const words = ["image", "visibilité", "site web", "application", "ERP", "croissance"];
let wi = 0; const rot = $("rot");
if (!reduce) setInterval(() => {
  rot.classList.add("out");
  setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove("out"); rot.classList.add("in"); setTimeout(() => rot.classList.remove("in"), 350); }, 350);
}, 2200);

/* bandeau défilant */
const tags = ["Logo", "Charte graphique", "Company Profile", "Réseaux sociaux", "Motion design", "Photo corporate", "SEO", "Sites web", "Applications mobiles", "ERP", "Gestion de stock", "Gestion de flotte", "Facturation", "Automatisation", "Assistants IA"];
$("marq").innerHTML = [...tags, ...tags].map(t => `<span>${t}</span>`).join("");

/* apparition + compteurs */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
  if (e.target.id === "wa") playChat();
}), { threshold: .15 });
document.querySelectorAll(".rv, #method, #wa").forEach(el => io.observe(el));
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const n = +e.target.dataset.count, t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / 1200); e.target.textContent = Math.round(n * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(step); };
  reduce ? e.target.textContent = n : requestAnimationFrame(step);
}), { threshold: .5 });
document.querySelectorAll("[data-count]").forEach(el => cio.observe(el));

/* onglets pôles */
const tabs = [...document.querySelectorAll(".tab")];
const show = tab => {
  tabs.forEach(t => { const on = t === tab; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; const p = $(t.getAttribute("aria-controls")); p.hidden = !on; p.classList.toggle("show", on); if (on) p.classList.add("in"); });
  if (tab.id === "t-t") drawDash();
};
tabs.forEach((t, i) => {
  t.addEventListener("click", () => show(t));
  t.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); show(n); } });
});

/* couleurs copiables */
document.querySelectorAll(".sw").forEach(s => {
  const copy = () => { navigator.clipboard?.writeText(s.dataset.hex).catch(() => {}); s.classList.add("copied"); setTimeout(() => s.classList.remove("copied"), 1200); };
  s.addEventListener("click", copy); s.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); copy(); } });
});

/* grille Instagram + calendrier */
const posts = [["Votre image, votre atout", "a1"], ["Stock maîtrisé 📦", "a2"], ["Avant / Après", "a3"], ["Votre audit digital", "a2"], ["5 prestataires ? Un seul.", "a1"], ["Flotte sous contrôle 🚚", "a3"], ["Conseil du lundi 💡", "a3"], ["Nouveau site ✨", "a1"], ["Factures en 1 clic", "a2"]];
$("igg").innerHTML = posts.map(p => `<div class="${p[1]}">${p[0]}</div>`).join("");
const plan = { 0: "p", 2: "p", 4: "v", 5: "p" };
$("cal").innerHTML = Array.from({ length: 28 }, (_, i) => `<span class="${plan[i % 7] || ""}">${i + 1}</span>`).join("");

/* tableau de bord interactif */
const mods = {
  stock: { t: "Stock Manager", k: [["Articles", 1284, "+2,1 %"], ["Entrées", 312, "+18"], ["Ruptures", 3, "−4"]], d: [42, 55, 48, 63, 58, 72, 69, 81], l: [["Ciment 50 kg", "En stock", "ok1"], ["Gants de sécurité", "Seuil bas", "wa1"], ["Câble 2,5 mm", "En stock", "ok1"]], msg: "Nouvelle entrée : 40 sacs de ciment" },
  flotte: { t: "Fleet Manager", k: [["Véhicules", 24, "22 actifs"], ["Carburant", 3180, "litres/mois"], ["Entretiens", 2, "cette semaine"]], d: [70, 64, 66, 58, 61, 54, 57, 50], l: [["Camion LSH-204", "En mission", "ok1"], ["Pick-up LSH-117", "Vidange due", "wa1"], ["Bus LSH-088", "Au garage", "wa1"]], msg: "Plein enregistré : LSH-204, 120 L" },
  factures: { t: "Invoice Manager", k: [["Facturé", 18450, "$ ce mois"], ["Encaissé", 14200, "77 %"], ["En retard", 2, "relances"]], d: [20, 34, 41, 38, 52, 60, 66, 77], l: [["FAC-0142 · Kat Mining", "Payée", "ok1"], ["FAC-0143 · Trans Log", "En attente", "wa1"], ["FAC-0144 · Hôtel Ruwe", "Payée", "ok1"]], msg: "Facture FAC-0145 payée : 1 500 $" }
};
let mod = "stock", data = mods.stock.d.slice();
const fmt = n => n.toLocaleString("fr-FR");
const svg = $("dchart");
function drawDash() {
  const m = mods[mod];
  $("dtitle").textContent = m.t;
  $("dk").innerHTML = m.k.map(k => `<div><small>${k[0]}</small><strong>${fmt(k[1])}</strong><br><em>${k[2]}</em></div>`).join("");
  $("dl").innerHTML = m.l.map(r => `<div><span>${r[0]}</span><b class="${r[2]}">${r[1]}</b></div>`).join("");
  drawChart();
}
function drawChart() {
  const W = svg.clientWidth || 300, H = svg.clientHeight || 120;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const max = 100, n = data.length, bw = W / n;
  const pts = data.map((v, i) => [i * bw + bw / 2, H - v / max * (H - 8)]);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  svg.innerHTML = `<defs><linearGradient id="g1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#315CF5" stop-opacity=".55"/><stop offset="1" stop-color="#315CF5" stop-opacity="0"/></linearGradient></defs>` +
    data.map((v, i) => `<rect x="${(i * bw + bw * .22).toFixed(1)}" y="${(H - v / max * (H - 8)).toFixed(1)}" width="${(bw * .56).toFixed(1)}" height="${(v / max * (H - 8)).toFixed(1)}" rx="4" fill="rgba(255,255,255,.07)"/>`).join("") +
    `<path d="${line} L${pts[n - 1][0]} ${H} L${pts[0][0]} ${H}Z" fill="url(#g1)"/><path d="${line}" fill="none" stroke="#8FB0FF" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<circle cx="${pts[n - 1][0]}" cy="${pts[n - 1][1]}" r="5" fill="#00B8A9" stroke="#101C35" stroke-width="2"/>`;
}
const chartRO = new ResizeObserver(drawChart); chartRO.observe(svg);
document.querySelectorAll(".dsb button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".dsb button").forEach(x => x.classList.toggle("on", x === b));
  mod = b.dataset.mod; data = mods[mod].d.slice(); drawDash();
}));
let tick = 0;
setInterval(() => {
  if ($("p-t").hidden || document.hidden) return;
  data.push(Math.max(20, Math.min(95, data[data.length - 1] + (Math.random() * 18 - 7)))); data.shift();
  drawChart();
  if (++tick % 3 === 0) { $("toastt").textContent = mods[mod].msg; $("toast").classList.add("on"); setTimeout(() => $("toast").classList.remove("on"), 2200); }
}, 2400);
drawDash();

/* avant / après */
const ba = $("ba"), bar = $("bar");
bar.addEventListener("input", () => ba.style.setProperty("--x", bar.value + "%"));

/* avec / sans */
const rows = [
  ["Image peu professionnelle", "Refonte graphique et charte", "Crédibilité", "M4 4h16v16H4zM4 15l5-5 4 4 3-3 4 4"],
  ["Peu de visibilité, posts irréguliers", "Community management et contenus", "Présence constante", "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"],
  ["Peu de prospects", "Campagnes publicitaires ciblées", "Opportunités", "M3 3v18h18M7 15l4-4 3 3 5-6"],
  ["Stock géré sur Excel", "Application de gestion de stock", "Moins d'erreurs", "M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8"],
  ["Véhicules difficiles à suivre", "Gestion de flotte et carburant", "Meilleur contrôle", "M3 7h11v9H3zM14 10h4l3 3v3h-7"],
  ["Factures papier, données dispersées", "Facturation et ERP centralisé", "Gain de temps", "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"]
];
const cmp = $("cmp");
const renderCmp = after => {
  cmp.classList.toggle("after", after);
  cmp.innerHTML = rows.map(r => `<div class="row"><span class="ri"><svg viewBox="0 0 24 24"><path d="${r[3]}"/></svg></span><span><b>${after ? r[1] : r[0]}</b><small>${after ? "La solution NEXAMIND" : "Le problème"}</small></span><span class="tg">${after ? r[2] : "Frein"}</span></div>`).join("");
  $("tg0").setAttribute("aria-pressed", !after); $("tg1").setAttribute("aria-pressed", after);
};
$("tg0").addEventListener("click", () => renderCmp(false));
$("tg1").addEventListener("click", () => renderCmp(true));
renderCmp(false);

/* offres */
const plans = [
  { n: "Essential", pr: 250, d: "Pour professionnaliser sa présence digitale.", l: ["Audit initial", "Gestion de 2 réseaux sociaux", "8 publications graphiques par mois", "Rédaction des contenus", "Calendrier éditorial et programmation", "Rapport mensuel simplifié"] },
  { n: "Growth", pr: 500, d: "Pour gagner en visibilité et attirer des prospects.", top: 1, l: ["Gestion de 3 réseaux sociaux", "12 publications et 4 vidéos courtes par mois", "1 session de création de contenu", "Stratégie marketing mensuelle", "Gestion des commentaires et messages", "2 campagnes publicitaires", "Rapport mensuel de performance"] },
  { n: "Premium", pr: 800, d: "Pour externaliser l'essentiel de sa communication.", l: ["Gestion de 4 réseaux sociaux", "16 publications et 8 vidéos courtes par mois", "2 sessions de création de contenu", "Photographie corporate", "Stratégie de communication complète", "4 campagnes publicitaires", "Mises à jour mineures du site, suivi SEO", "Rapport détaillé et réunion mensuelle"] }
];
$("plans").innerHTML = plans.map(p => `<article class="plan rv${p.top ? " top" : ""}">${p.top ? '<span class="pill">Recommandé</span>' : "<span></span>"}<h3>${p.n}</h3><p class="price">${p.pr} $<small> / mois</small></p><p>${p.d}</p><ul>${p.l.map(x => `<li>${x}</li>`).join("")}</ul><a class="btn ${p.top ? "b1" : "b2"}" href="#contact" data-plan="${p.n}">Choisir ${p.n}</a></article>`).join("");
document.querySelectorAll(".plan").forEach(c => {
  io.observe(c);
  if (reduce) return;
  c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`; });
  c.addEventListener("pointerleave", () => c.style.transform = "");
});
document.querySelectorAll("[data-plan]").forEach(a => a.addEventListener("click", () => { $("msg").value = "Bonjour, je suis intéressé(e) par l'abonnement " + a.dataset.plan + "."; }));

const oneoff = [["Création de logo", "100 – 250 $"], ["Identité visuelle complète", "250 – 600 $"], ["Company Profile", "200 – 500 $"], ["Site web vitrine", "500 – 1 200 $"], ["Site web avancé", "1 200 – 3 000 $"], ["Production vidéo corporate", "300 – 1 500 $"], ["Application de facturation", "500 – 1 500 $"], ["Application de gestion de stock", "800 – 2 500 $"], ["Application de gestion de flotte", "1 000 – 3 500 $"], ["ERP personnalisé", "dès 2 500 $"], ["Automatisation et agents IA", "Sur devis"], ["Maintenance informatique", "dès 50 $/mois"]];
$("oneoff").innerHTML = oneoff.map(r => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td></tr>`).join("");

/* secteurs */
const ic = {
  mine: "M2 20h20M5 20l4-9 3 4 3-6 4 11M14 5l2-2 2 2-2 2z", truck: "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6zM17 19.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z",
  shop: "M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18M9 20v-6h6v6", food: "M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 4-3 7h3v11",
  med: "M12 5v14M5 12h14M4 4h16v16H4z", home: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5", build: "M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6M9 11h6", brief: "M3 7h18v13H3zM8 7V4h8v3M3 12h18"
};
const sect = [["Sous-traitants miniers", "Company Profile, site web, ERP", "mine", 1], ["Transport et logistique", "Gestion de flotte et de carburant", "truck", 1], ["Commerces et distributeurs", "Gestion de stock et facturation", "shop", 1], ["Restaurants et hôtels", "Marketing et visibilité", "food"], ["Cliniques et hôpitaux", "Applications de gestion et communication", "med"], ["Immobilier", "Site web, publicité, suivi des prospects", "home"], ["Construction", "Gestion de projets et des dépenses", "build"], ["Cabinets de conseil", "Branding, site web et LinkedIn", "brief"]];
$("sect").innerHTML = sect.map(s => `<div class="sec rv${s[3] ? " focus" : ""}"><span class="si"><svg viewBox="0 0 24 24"><path d="${ic[s[2]]}"/></svg></span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
document.querySelectorAll(".sec").forEach(c => { io.observe(c); c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }); });
$("sec").insertAdjacentHTML("beforeend", sect.map(s => `<option>${s[0]}</option>`).join("") + "<option>Autre</option>");

/* logiciels */
const mini = {
  bars: '<svg viewBox="0 0 100 50" preserveAspectRatio="none"><rect x="6" y="28" width="12" height="22" rx="2" fill="#9DB4FF"/><rect x="24" y="18" width="12" height="32" rx="2" fill="#315CF5"/><rect x="42" y="24" width="12" height="26" rx="2" fill="#9DB4FF"/><rect x="60" y="10" width="12" height="40" rx="2" fill="#315CF5"/><rect x="78" y="4" width="12" height="46" rx="2" fill="#00B8A9"/></svg>',
  route: '<svg viewBox="0 0 100 50"><path d="M8 40 C30 40 30 12 52 14 S78 38 92 10" fill="none" stroke="#315CF5" stroke-width="3" stroke-dasharray="5 4"/><circle cx="8" cy="40" r="5" fill="#101C35"/><circle cx="92" cy="10" r="5" fill="#00B8A9"/><rect x="44" y="8" width="16" height="10" rx="2" fill="#1F47DB"/></svg>',
  inv: '<svg viewBox="0 0 100 50"><rect x="6" y="4" width="54" height="42" rx="4" fill="#F0F4FA"/><rect x="12" y="11" width="28" height="4" rx="2" fill="#101C35"/><rect x="12" y="21" width="40" height="3" rx="1.5" fill="#C9D3E5"/><rect x="12" y="28" width="34" height="3" rx="1.5" fill="#C9D3E5"/><rect x="12" y="36" width="20" height="5" rx="2.5" fill="#315CF5"/><circle cx="80" cy="25" r="15" fill="none" stroke="#DCE3EF" stroke-width="6"/><circle cx="80" cy="25" r="15" fill="none" stroke="#00B8A9" stroke-width="6" stroke-dasharray="72 94" transform="rotate(-90 80 25)"/></svg>',
  erp: '<svg viewBox="0 0 100 50"><rect x="40" y="16" width="20" height="18" rx="4" fill="#315CF5"/><g fill="#9DB4FF"><rect x="6" y="4" width="18" height="12" rx="3"/><rect x="6" y="34" width="18" height="12" rx="3"/><rect x="76" y="4" width="18" height="12" rx="3"/><rect x="76" y="34" width="18" height="12" rx="3"/></g><path d="M24 10h16v8M24 40h16v-8M76 10H60v8M76 40H60v-8" fill="none" stroke="#101C35" stroke-width="1.5"/></svg>'
};
const prods = [["Fleet Manager", "Véhicules, carburant, maintenance, chauffeurs et dépenses.", "route"], ["Stock Manager", "Stocks, inventaires, fournisseurs, entrées et sorties.", "bars"], ["Invoice Manager", "Devis, factures, clients, paiements et créances.", "inv"], ["Business Manager", "ERP modulaire pour PME, toutes vos opérations centralisées.", "erp"]];
$("prods").innerHTML = prods.map(p => `<div class="prod rv"><div class="mini"><div class="mt"><i></i><i></i><i></i></div>${mini[p[2]]}</div><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join("");
document.querySelectorAll(".prod").forEach(c => io.observe(c));

/* conversation WhatsApp */
let played = false;
function playChat() {
  if (played) return; played = true;
  const ms = [...document.querySelectorAll("#wa .msg")], typ = $("typing");
  if (reduce) { ms.forEach(m => m.classList.add("on")); return; }
  const seq = [[0, 300], ["t", 900], [1, 2200], [2, 3300], ["t", 3900], [3, 5000]];
  seq.forEach(([i, t]) => setTimeout(() => {
    if (i === "t") { typ.classList.add("on"); return; }
    typ.classList.remove("on");
    ms[i].classList.add("on");
    if (i === 1) ms[3].before(typ);
  }, t));
}

/* formulaire */
const needs = ["Audit digital", "Logo et identité", "Réseaux sociaux", "Site web", "Application / ERP", "Automatisation"];
$("needs").innerHTML = needs.map((n, i) => `<button type="button" aria-pressed="${i === 0}">${n}</button>`).join("");
$("needs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); });
$("f").addEventListener("submit", e => {
  e.preventDefault();
  const ok = $("ok"), nom = $("nom").value.trim();
  if (!nom) { $("nom").focus(); ok.textContent = "Merci d'indiquer votre nom."; ok.classList.add("show"); return; }
  const sel = [...$("needs").querySelectorAll('[aria-pressed="true"]')].map(b => b.textContent);
  const L = ["Bonjour NEXAMIND,", "Nom : " + nom];
  if ($("ent").value.trim()) L.push("Entreprise : " + $("ent").value.trim());
  if ($("tel").value.trim()) L.push("Téléphone : " + $("tel").value.trim());
  if ($("sec").value) L.push("Secteur : " + $("sec").value);
  if (sel.length) L.push("Besoins : " + sel.join(", "));
  if ($("msg").value.trim()) L.push("", $("msg").value.trim());
  const url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(L.join("\n"));
  ok.textContent = "Votre message est prêt. ";
  const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Ouvrir WhatsApp pour l'envoyer";
  ok.append(a, "."); ok.classList.add("show");
});
}
