// Batch UI generation via Stitch MCP API — native fetch, no dependencies.
// Usage: STITCH_API_KEY=... node generate-screens.mjs
import { mkdirSync, existsSync, writeFileSync, readFileSync } from "fs";
import { join } from "path";

const API = "https://stitch.googleapis.com/mcp";
const KEY = process.env.STITCH_API_KEY;
const PROJECT = "9065640714833085738"; // BARE numeric id — SDK strips "projects/" prefix
const OUT = "stitch-output";
const CONCURRENCY = 2;

if (!KEY) { console.error("Missing STITCH_API_KEY"); process.exit(1); }
mkdirSync(OUT, { recursive: true });

const SITE_STYLE = `Website for 'AtlasDrive', a premium car rental agency in Marrakech, Morocco. UI text in FRENCH. Modern, trustworthy desktop web page. Colors: deep emerald green primary, warm sand/amber accents, white background, elegant typography. Sticky header: logo, nav (Accueil, Nos Voitures, Services, Contact), FR/AR language switcher, green 'Réserver' button. Footer with contact info, WhatsApp, links. Floating WhatsApp button bottom right. `;

const ADMIN_STYLE = `Admin back-office screen for 'AtlasDrive', a car rental agency in Morocco. UI text in FRENCH. Clean professional admin dashboard UI, light theme, emerald green accents, white cards on light gray background. Left sidebar navigation with icons: Tableau de bord, Planning, Réservations, Flotte, Tarifs, Clients, Caisse, Rapports, Paramètres. Top bar with search, notifications bell, user avatar 'Ahmed - Gérant'. `;

const SCREENS = [
  // ---------- PUBLIC SITE ----------
  { id: "home", prompt: SITE_STYLE + `Homepage. Hero with a beautiful photo of a car on a Moroccan desert road and headline 'Location de voiture à Marrakech' + subtitle 'Kilométrage illimité · Annulation gratuite · Livraison aéroport'. A prominent booking search widget card overlapping the hero (lieu de prise en charge dropdown, date/heure de prise, date/heure de retour, large green button 'Voir les voitures disponibles'). 'Nos véhicules populaires' section with 6 car cards (photo, name like Dacia Logan / Hyundai i10 / Renault Clio / Dacia Duster, spec icons manual/auto, A/C, 5 places, fuel, price 'à partir de 250 MAD/jour', button Réserver). 'Pourquoi nous choisir' trust section with 4 icons (Kilométrage illimité, Assistance 24/7, Livraison aéroport gratuite, Sans frais cachés). Steps section 'Comment ça marche' (1 Choisissez, 2 Réservez, 3 Conduisez). Customer reviews carousel with Google rating 4.8 stars. FAQ accordion preview. CTA banner 'Réservez votre voiture aujourd'hui'.` },
  { id: "fleet", prompt: SITE_STYLE + `Fleet listing page 'Nos Voitures'. Top: horizontal summary of selected dates with edit button ('Marrakech · 15 juin 10:00 → 22 juin 10:00'). Left sidebar filters: catégorie (Citadine, Berline, SUV, Luxe), boîte de vitesse (Manuelle/Automatique), carburant (Diesel/Essence), climatisation, prix par jour range slider. Main: grid of 9 car cards, each with photo, car name (Dacia Logan, Hyundai i10, Renault Clio, Dacia Duster, Kia Picanto, Peugeot 208, Hyundai Tucson, Mercedes Classe A, Volkswagen Touareg), spec icons (gearbox, seats, A/C, fuel), badge 'Kilométrage illimité', total price for the period and per-day price in MAD, green button 'Réserver'. Sort dropdown top right. Pagination at bottom.` },
  { id: "car-detail", prompt: SITE_STYLE + `Car detail page for 'Dacia Duster 2024'. Breadcrumb. Left: large photo gallery with thumbnails. Right: booking card with selected dates, price breakdown (7 jours × 350 MAD = 2 450 MAD), caution '5 000 MAD à la prise du véhicule', big green button 'Réserver maintenant', WhatsApp button 'Réserver via WhatsApp', reassurance icons (Annulation gratuite, Paiement à la livraison, Kilométrage illimité). Below: specs grid (5 places, Diesel, Manuelle, Climatisation, 5 portes, Bluetooth), tabbed section: Description / Conditions de location (age minimum 23 ans, permis 2 ans, caution, carburant plein/plein) / Avis clients. Bottom: 'Véhicules similaires' carousel with 3 car cards.` },
  { id: "booking-extras", prompt: SITE_STYLE + `Booking funnel step 2 of 4 'Options & Extras' with progress stepper at top (1 Dates ✓, 2 Options [active], 3 Conducteur, 4 Confirmation). Left main column: selectable extra cards with checkbox, icon, name, price: Siège bébé (+30 MAD/jour), Rehausseur enfant (+20 MAD/jour), GPS (+25 MAD/jour), Conducteur additionnel (+40 MAD/jour), Assurance tous risques sans franchise (+80 MAD/jour), Livraison aéroport Marrakech Menara (gratuit badge), Livraison à l'hôtel (+150 MAD). Right sticky sidebar: order summary card with selected car photo (Dacia Duster), dates, base price, selected extras lines, total in MAD, note 'Paiement à la prise du véhicule — espèces ou carte', button 'Continuer'.` },
  { id: "booking-driver", prompt: SITE_STYLE + `Booking funnel step 3 of 4 'Informations du conducteur' with progress stepper (1 ✓, 2 ✓, 3 active, 4). Form card: Prénom, Nom, Téléphone (with Morocco +212 flag prefix, WhatsApp checkbox 'Ce numéro a WhatsApp'), Email, Date de naissance, N° CIN ou Passeport, N° de permis de conduire, date d'obtention du permis, dropdown lieu de prise en charge (Agence Marrakech / Aéroport Menara / Hôtel), conditional field N° de vol, champ Commentaire. Info alert box: 'Le conducteur doit avoir au moins 23 ans et un permis de plus de 2 ans pour cette catégorie'. Right sticky summary sidebar same as before. Button 'Continuer vers la confirmation'.` },
  { id: "booking-confirm", prompt: SITE_STYLE + `Booking funnel step 4 of 4 'Confirmation' with full progress stepper. Main: recap card sections — Véhicule (Dacia Duster photo + specs), Dates & Lieux (prise: Aéroport Menara 15 juin 10:00, retour: Agence 22 juin 10:00), Conducteur (name, phone, permis), Options (Siège bébé, Assurance tous risques), detailed price table with lines and total 3 010 MAD, highlighted info box 'Paiement à la prise du véhicule (espèces ou carte) · Caution 5 000 MAD · Annulation gratuite jusqu'à 24h avant', checkbox 'J'accepte les conditions générales de location', big green button 'Confirmer ma réservation'. Trust badges below.` },
  { id: "booking-success", prompt: SITE_STYLE + `Booking confirmation success page. Centered card: big green animated checkmark, 'Demande de réservation envoyée !', reference number 'REF: AD-2026-0457', text 'Notre équipe vous confirmera par WhatsApp dans moins de 30 minutes.', summary mini-card (Dacia Duster, 15→22 juin, Aéroport Menara, total 3 010 MAD à payer sur place), checklist 'À apporter le jour J: Permis de conduire (2+ ans), CIN ou passeport, Caution 5 000 MAD', two buttons: green WhatsApp 'Discuter avec nous' and outline 'Voir ma réservation'. ` },
  { id: "city-landing", prompt: SITE_STYLE + `SEO landing page 'Location de voiture à l'Aéroport Marrakech Menara'. Hero with airport photo and H1, USP bar (Livraison gratuite à l'aéroport, Accueil avec pancarte, Kilométrage illimité), embedded booking search widget, SEO text section in French about car rental at Marrakech airport with H2/H3 structure, popular cars grid (4 cards), steps section, FAQ accordion specific to airport pickup (Comment récupérer la voiture à l'aéroport?, Que faire si mon vol est en retard?), Google reviews strip, map showing agency location, CTA banner.` },
  { id: "faq", prompt: SITE_STYLE + `FAQ page 'Questions fréquentes'. Search bar at top, category pills (Réservation, Paiement & Caution, Documents, Kilométrage & Carburant, Assurance), accordion list with open first item: 'Quels documents pour louer une voiture au Maroc ?' answered (permis 2+ ans, CIN/passeport, âge minimum), other questions: caution amount, paiement espèces, annulation gratuite, kilométrage illimité, politique carburant plein/plein, conduite hors Maroc interdite, livraison aéroport. Contact CTA card at bottom 'Vous n'avez pas trouvé votre réponse ?' with WhatsApp and phone buttons.` },
  { id: "contact", prompt: SITE_STYLE + `Contact page. Two columns: left contact form (Nom, Email, Téléphone, Sujet dropdown, Message, green submit button 'Envoyer'); right info card: address 'Av. Mohammed V, Guéliz, Marrakech', phone click-to-call, WhatsApp green button, email, horaires (Lun-Dim 8h-22h), social icons. Below: full-width embedded Google map with marker. Top of page small hero 'Contactez-nous'.` },
  { id: "about-services", prompt: SITE_STYLE + `'Nos Services' page. Hero banner. Services grid of 6 cards with icons and short FRENCH descriptions: Livraison à l'aéroport (gratuite), Livraison à l'hôtel, Location longue durée (tarifs dégressifs), Location avec chauffeur, Assistance 24/7, Kilométrage illimité. Section 'Notre agence' with photo of storefront and text about the agency since 2015, fleet of 40+ vehicles. Stats band (10 000+ clients, 4.8★ Google, 40+ véhicules, 24/7 assistance). Team photo section. CTA banner 'Réservez votre voiture maintenant'.` },
  { id: "login-otp", prompt: SITE_STYLE + `Customer login page 'Mon Compte'. Centered card: title 'Connexion', subtitle 'Recevez un code par WhatsApp ou SMS', phone input with +212 flag, green button 'Recevoir le code', then OTP step shown: 6 digit code boxes, resend countdown link 'Renvoyer le code (45s)', button 'Se connecter'. Alternative: small link 'Continuer sans compte'. Side illustration of a car and phone. ` },
  { id: "account-bookings", prompt: SITE_STYLE + `Customer account page 'Mes Réservations'. Account layout with small left menu (Mes réservations [active], Mon profil, Mes documents, Déconnexion). Main: tabs (En cours, À venir, Passées, Annulées). Booking cards list: each with car photo, name, ref AD-2026-0457, status badge (Confirmée green / En attente orange / Terminée gray), dates, pickup location, total MAD, buttons 'Détails', 'Modifier', 'Prolonger' on the active one. Empty state illustration on one tab.` },
  { id: "account-booking-detail", prompt: SITE_STYLE + `Customer booking detail page for REF AD-2026-0457, status badge 'Confirmée'. Timeline status (Demande envoyée ✓ → Confirmée ✓ → Véhicule récupéré → Retour). Car card (Dacia Duster). Info sections: dates & lieux with map, conducteur, options, price breakdown, payment note 'À payer sur place: 3 010 MAD + caution 5 000 MAD'. Action buttons: 'Modifier les dates', 'Demander une prolongation', 'Annuler (gratuit jusqu'au 14 juin)', WhatsApp support button. Cancellation policy info box.` },

  // ---------- ADMIN ----------
  { id: "admin-dashboard", prompt: ADMIN_STYLE + `Dashboard 'Tableau de bord'. KPI cards row: Départs aujourd'hui (5), Retours aujourd'hui (3), Réservations en attente (4, orange), Revenus du mois (84 500 MAD, +12%). Fleet utilization donut chart (78% de la flotte louée). Revenue line chart over 30 days. 'Départs du jour' table (heure, client, véhicule, lieu, statut, action button Check-out). 'Retours en retard' alert list in red (1 item: Clio - M. Bennani - 2h de retard, button Contacter). Recent activity feed right column.` },
  { id: "admin-planning", prompt: ADMIN_STYLE + `Planning calendar screen — THE core screen. Horizontal Gantt-style availability calendar: rows = vehicles (photo thumbnail + name + plate: Dacia Logan 12345-A-40, Duster, Clio 5, i10, Tucson...), columns = days of June 2026 with today highlighted. Colored booking blocks spanning days: green = confirmée, orange = en attente, blue = en cours, gray = maintenance, with client name on block. Visible conflict warning icon on one overlap. Top toolbar: month navigation, view toggle (Semaine/Mois), filter by category, search client, legend of colors, button '+ Nouvelle réservation'. One block shows a drag handle. Right-side slide-over panel open showing booking quick details (client, phone with WhatsApp icon, dates, price, buttons Confirmer/Modifier).` },
  { id: "admin-bookings", prompt: ADMIN_STYLE + `Bookings list 'Réservations'. Status filter tabs with counts: Toutes (156), En attente (4), Confirmées (12), En cours (9), Terminées, Annulées, No-show. Search bar + date range filter + export button. Table: Réf, Client (name + phone icon), Véhicule, Départ (date + lieu), Retour, Montant MAD, Paiement (badge: À payer / Payé / Acompte), Statut badge, actions menu (Confirmer, Check-out, Voir, Annuler). Row hover state. Pending rows highlighted slightly orange. Pagination.` },
  { id: "admin-booking-detail", prompt: ADMIN_STYLE + `Booking detail admin screen REF AD-2026-0457 with big status stepper (Demande → Confirmée → En cours → Terminée) currently 'Confirmée'. Action buttons top right: 'Check-out véhicule' (primary green), 'Modifier', 'Annuler', 'No-show'. Cards: Client (name, phone + WhatsApp button, CIN, permis with photo thumbnails of documents), Véhicule assigned (Duster + change vehicle dropdown), Dates & lieux, Options list, Tarification editable table with total 3 010 MAD, Paiements section (0 MAD reçu — button 'Encaisser'), Caution (5 000 MAD — non déposée), internal notes timeline with staff comments.` },
  { id: "admin-checkout", prompt: ADMIN_STYLE + `Check-out (départ véhicule) screen 'État des lieux — Départ' for booking AD-2026-0457. Steps panel: 1 Documents (CIN + permis verified with scan upload thumbnails, checkboxes), 2 État du véhicule: car diagram silhouette top view with clickable damage markers (one X marker on front bumper), photo upload grid (6 photo slots: face avant, arrière, côtés, intérieur, compteur), fuel gauge selector (8/8 plein selected), kilométrage input (45 230 km), 3 Caution: amount 5 000 MAD, method radio (Espèces / Chèque / Empreinte CB), received checkbox, 4 Paiement location: 3 010 MAD, méthode Espèces, encaissé checkbox. Bottom: signature pad area 'Signature du client' and big green button 'Générer le contrat PDF & Démarrer la location'.` },
  { id: "admin-checkin", prompt: ADMIN_STYLE + `Check-in (retour véhicule) screen 'État des lieux — Retour' for booking AD-2026-0457, alert badge 'Retour: +1h30 de retard'. Comparison layout: left column 'Départ' (photos thumbnails, fuel 8/8, km 45 230), right column 'Retour' to fill: photo upload grid, fuel selector (6/8 selected, warning '2/8 manquant = 180 MAD'), km input 46 110 (info: 880 km parcourus), damage diagram with new marker added in red on rear door + damage note field + estimated cost input 400 MAD. Section 'Frais supplémentaires' auto table: Retard 1h30 (gratuit ≤1h, +100 MAD), Carburant manquant 180 MAD, Dommage portière 400 MAD = Total retenu sur caution 680 MAD. Caution settlement: reçue 5 000 → à rembourser 4 320 MAD, method Espèces, button 'Clôturer la location & rembourser caution'.` },
  { id: "admin-fleet", prompt: ADMIN_STYLE + `Fleet management 'Flotte'. Toolbar: search, filter by catégorie/statut, button '+ Ajouter un véhicule'. Cards grid OR table of vehicles: photo, name + year, immatriculation (12345-A-40), catégorie badge, statut badge (Disponible green / Loué blue / Maintenance orange / Hors service red), km actuel, prochaine vidange progress bar (1 200 km restants), assurance expiry date (red if < 30 days: 'Assurance expire dans 12j'), visite technique date, daily rate MAD, actions (Modifier, Planning, Désactiver). One row has red warning icons. Summary chips top: 42 véhicules, 33 disponibles, 6 loués, 3 maintenance.` },
  { id: "admin-car-form", prompt: ADMIN_STYLE + `Vehicle edit screen 'Modifier le véhicule — Dacia Duster 2024'. Tabs: Informations / Tarifs / Maintenance / Documents. Informations tab shown: photo gallery upload manager, fields (marque, modèle, année, immatriculation, catégorie dropdown, boîte, carburant, places, portes, couleur, climatisation toggle, km actuel, statut dropdown), équipements checkboxes (Bluetooth, GPS, Caméra de recul, Régulateur). Maintenance tab partially visible as second card: vidange rule every 10 000 km with next due, entries history table (date, type, coût MAD, garage), alerts toggles for assurance/visite technique/vignette expiry with date pickers. Save button sticky bottom.` },
  { id: "admin-pricing", prompt: ADMIN_STYLE + `Pricing screen 'Tarifs & Saisons'. Section 1: Saisons table with colored rows (Basse saison: 1 nov–14 juin ×1.0, Haute saison: 15 juin–15 sept ×1.4, Fêtes & fin d'année: 15 déc–5 jan ×1.6) with edit buttons and '+ Ajouter une saison'. Section 2: rates matrix table per category: rows = catégories (Citadine, Berline, SUV, Luxe), columns = duration tiers (1-3j, 4-7j, 8-15j, 16-29j, 30j+), cells editable prices in MAD/jour. Section 3: Extras pricing list (Siège bébé 30 MAD/j, GPS 25 MAD/j, Conducteur additionnel 40 MAD/j, Assurance tous risques 80 MAD/j, Livraison hôtel 150 MAD flat) with edit. Section 4: per-category caution amounts and minimum driver age/license years.` },
  { id: "admin-customers", prompt: ADMIN_STYLE + `Customers screen 'Clients'. Search + filter (Tous, Fidèles, Blacklist). Table: avatar initials, Nom, Téléphone (WhatsApp icon), CIN/Passeport, Nb locations, Total dépensé MAD, Dernière location, badge (Fidèle gold / Nouveau / Blacklist red), actions. Right slide-over open: customer profile 'Youssef Bennani' with contact info, document scans (CIN recto/verso, permis) with verify badges, rental history list, notes field, blacklist toggle with reason, button 'Nouvelle réservation pour ce client'.` },
  { id: "admin-caisse", prompt: ADMIN_STYLE + `Cash register screen 'Caisse'. Top KPI cards: Encaissé aujourd'hui (8 450 MAD), Cautions détenues (45 000 MAD), Cautions à rembourser (4 320 MAD), Solde caisse (12 730 MAD). Filter by date range and type. Transactions table: date/heure, type badge (Paiement location green / Caution reçue blue / Caution remboursée orange / Frais supplémentaires purple / Dépense red), réservation ref link, client, méthode (Espèces/Carte/Chèque), montant +/- MAD colored, encaissé par (staff name). Button '+ Nouvelle opération' and 'Clôture de caisse du jour' generating a daily summary modal partially visible with totals by method.` },
  { id: "admin-reports", prompt: ADMIN_STYLE + `Reports screen 'Rapports'. Date range picker + export PDF/Excel buttons. Charts grid: Revenue bar chart by month, Taux d'utilisation de la flotte line chart (%, target line 75%), Revenus par catégorie donut (SUV 45%...), Top 5 véhicules table (véhicule, jours loués, revenus MAD, taux occupation), Top clients table, Réservations par canal (Site web 60%, WhatsApp 25%, Téléphone 15%) horizontal bars, no-show & annulation rate KPI cards.` },
  { id: "admin-settings", prompt: ADMIN_STYLE + `Settings screen 'Paramètres'. Left sub-nav: Agence, Lieux de prise en charge, Utilisateurs & rôles, Notifications, Réservation. Main shows Agence: logo upload, nom, adresse, téléphones, WhatsApp number, horaires grid, langues (FR par défaut, AR activé toggle RTL). Below 'Lieux' card: list (Agence Guéliz, Aéroport Marrakech Menara gratuit, Livraison hôtel +150 MAD) with add button. 'Utilisateurs' card: table (Ahmed - Gérant - tous droits, Karim - Agent - réservations & check-in/out) with role dropdowns and '+ Inviter un utilisateur'. Notifications card: toggles for WhatsApp/Email templates (Nouvelle demande, Confirmation, Rappel J-1, Rappel retour) with edit template buttons.` },
];

const headers = {
  "Content-Type": "application/json",
  "Accept": "application/json, text/event-stream",
  "x-goog-api-key": KEY,
};

let rpcId = 100;
async function callTool(name, args, timeoutMs = 600000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(API, {
      method: "POST", headers, signal: ctrl.signal,
      body: JSON.stringify({ jsonrpc: "2.0", id: ++rpcId, method: "tools/call", params: { name, arguments: args } }),
    });
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch { throw new Error(`Non-JSON (HTTP ${res.status}): ${text.slice(0, 300)}`); }
    if (json.error) throw new Error(`RPC error: ${JSON.stringify(json.error).slice(0, 300)}`);
    if (json.result?.isError) throw new Error(`Tool error: ${JSON.stringify(json.result.content).slice(0, 300)}`);
    return json.result;
  } finally { clearTimeout(t); }
}

// Extract screens from the known response shape:
// result.structuredContent.outputComponents[].design.screens[] -> { id|name, htmlCode.downloadUrl, screenshot.downloadUrl }
function extractScreens(result) {
  const sc = result?.structuredContent ?? {};
  const merged = { ...sc };
  for (const c of result?.content ?? []) {
    if (c?.type === "text") { try { Object.assign(merged, JSON.parse(c.text)); } catch {} }
  }
  const screens = [];
  for (const comp of merged.outputComponents ?? []) {
    for (const s of comp?.design?.screens ?? []) {
      let id = s.id;
      if (!id && typeof s.name === "string" && s.name.includes("/screens/")) id = s.name.split("/screens/")[1];
      screens.push({ id: id || `screen-${screens.length + 1}`, html: s.htmlCode?.downloadUrl, image: s.screenshot?.downloadUrl });
    }
  }
  return screens;
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
  return buf.length;
}

async function generateOne(screen, attempt = 1) {
  const respPath = join(OUT, `${screen.id}.response.json`);
  if (existsSync(respPath)) { console.log(`[skip] ${screen.id} (already done)`); return { id: screen.id, skipped: true }; }
  const t0 = Date.now();
  console.log(`[gen ] ${screen.id} — starting (attempt ${attempt})`);
  try {
    const result = await callTool("generate_screen_from_text", {
      projectId: PROJECT, prompt: screen.prompt, deviceType: "DESKTOP",
    });
    writeFileSync(respPath, JSON.stringify(result, null, 2));
    const screens = extractScreens(result);
    if (!screens.length) throw new Error("No screens in response");
    const dl = {};
    // primary screen named after the logical id; extras get a numeric suffix
    for (let i = 0; i < screens.length; i++) {
      const suffix = i === 0 ? "" : `-${i + 1}`;
      const base = `${screen.id}${suffix}`;
      if (screens[i].html) { try { dl[base + ".html"] = await download(screens[i].html, join(OUT, `${base}.html`)); } catch (e) { dl[base + ".html"] = "ERR " + e.message; } }
      if (screens[i].image) { try { dl[base + ".png"] = await download(screens[i].image, join(OUT, `${base}.png`)); } catch (e) { dl[base + ".png"] = "ERR " + e.message; } }
    }
    const secs = ((Date.now() - t0) / 1000).toFixed(0);
    console.log(`[ ok ] ${screen.id} in ${secs}s — ${screens.length} screen(s): ${Object.keys(dl).join(", ")}`);
    return { id: screen.id, ok: true, secs, files: Object.keys(dl), stitchScreenIds: screens.map(s => s.id) };
  } catch (e) {
    const msg = String(e.message || e);
    console.log(`[fail] ${screen.id}: ${msg.slice(0, 200)}`);
    const retriable = /429|RATE|RESOURCE_EXHAUSTED|UNAVAILABLE|503|timeout|abort|fetch failed|authentication credential|UNAUTHENTICATED|401|INTERNAL|500|deadline/i.test(msg);
    if (retriable && attempt < 4) {
      const wait = attempt * 90000;
      console.log(`[wait] ${screen.id}: retrying in ${wait / 1000}s`);
      await new Promise(r => setTimeout(r, wait));
      return generateOne(screen, attempt + 1);
    }
    return { id: screen.id, ok: false, error: msg.slice(0, 300) };
  }
}

async function run() {
  console.log(`Generating ${SCREENS.length} screens, concurrency ${CONCURRENCY}`);
  const queue = [...SCREENS];
  const results = [];
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) {
      const s = queue.shift();
      results.push(await generateOne(s));
      await new Promise(r => setTimeout(r, 3000)); // gentle pacing
    }
  });
  await Promise.all(workers);
  writeFileSync(join(OUT, "_summary.json"), JSON.stringify(results, null, 2));
  const ok = results.filter(r => r.ok || r.skipped).length;
  console.log(`DONE: ${ok}/${SCREENS.length} succeeded. Summary in ${OUT}/_summary.json`);
}
run();
