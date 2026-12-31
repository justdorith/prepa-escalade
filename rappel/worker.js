// Rappel du soir de https://justdorith.github.io/prepa-escalade/ (Cloudflare Workers, offre gratuite).
// Un appareil qui active le rappel reçoit une notification par jour, à l'heure qu'il a choisie.
// Gardé par appareil : l'adresse d'envoi créée par son navigateur, l'heure, le fuseau horaire et les dates des soirs sans
// rappel. Ni nom, ni suivi, ni adresse IP. Tout est effacé quand le rappel est arrêté.
import { DurableObject } from "cloudflare:workers";

const SITE = "https://justdorith.github.io", PAGE = SITE + "/prepa-escalade/";
const MIN = 6e4, PLACES = 200, LOT = 20;
const RETARD = 180 * MIN; // trois heures après l'heure choisie, la soirée est passée : plus de rappel
// seuls services de notification acceptés : Google, Mozilla, Apple, Microsoft
const SERVICES = /^(fcm\.googleapis\.com|jmt17\.google\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)+push\.apple\.com|([a-z0-9-]+\.)+notify\.windows\.com)$/;
// un abonnement tout neuf est parfois refusé (404 ou 410) le temps que Google le reconnaisse : on insiste, en secondes, pendant 40 minutes environ
const INSISTE = [5, 10, 20, 40, 60, 120, 300, 600, 1200], RELANCE = [60, 180, 540];
// réglages d'essai, absents en ligne
const essai = env => (env.ESSAI ? JSON.parse(env.ESSAI) : {});

// ---------- l'heure, dans le fuseau de l'appareil ----------
const horloges = new Map();
const lit = (t, fuseau) => {
  let h = horloges.get(fuseau);
  if (!h) horloges.set(fuseau, h = new Intl.DateTimeFormat("en-US", { timeZone: fuseau, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }));
  const p = {};
  for (const { type, value } of h.formatToParts(t)) p[type] = +value;
  return p;
};
const decalage = (t, fuseau) => { const p = lit(t, fuseau); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(t / MIN) * MIN; };
const jourLocal = (t, fuseau) => { const p = lit(t, fuseau); return [p.year, p.month, p.day].map((v, i) => String(v).padStart(i ? 2 : 4, "0")).join("-"); };
// la prochaine fois qu'il sera cette heure-là (en minutes depuis minuit). Changement d'heure : on essaie le décalage de la veille,
// puis celui du lendemain ; si cette heure n'existe pas ce jour-là, c'est une heure plus tard
function prochain(heure, fuseau, t) {
  const p = lit(t, fuseau), juste = x => { const l = lit(x, fuseau); return l.hour * 60 + l.minute === heure; };
  for (let n = 0; ; n++) {
    const mur = Date.UTC(p.year, p.month - 1, p.day + n, 0, heure), [a, b] = [-1440, 1440].map(m => mur - decalage(mur + m * MIN, fuseau)), x = !juste(a) && juste(b) ? b : a;
    if (x > t) return x;
  }
}

// ---------- textes : la page met le nom de la séance, ceux-ci servent si elle n'a rien laissé dans le téléphone ----------
const dit = m => Math.floor(m / 60) + "\u00a0h" + (m % 60 ? "\u00a0" + String(m % 60).padStart(2, "0") : "");
const message = x => JSON.stringify({
  web_push: 8030,
  notification: {
    ...(x.genre === "essai"
      ? { title: "Le rappel marche", body: "Il arrive chaque soir à " + dit(x.heure) + ", sauf si ta séance est déjà cochée." }
      : { title: "Séance du soir", body: "15 minutes, quand tu veux." }),
    navigate: PAGE, lang: "fr", tag: x.genre,
  },
});

// ---------- chiffrement et signature (RFC 8291 et 8292) ----------
const te = new TextEncoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const oct = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const colle = (...l) => { const r = new Uint8Array(l.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of l) { r.set(x, i); i += x.length; } return r; };
const derive = async (secret, salt, info, n) => new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info },
  await crypto.subtle.importKey("raw", secret, "HKDF", false, ["deriveBits"]), n * 8));
const cleAppareil = p => crypto.subtle.importKey("raw", oct(p), { name: "ECDH", namedCurve: "P-256" }, false, []);

async function chiffre(texte, p256dh, auth) {
  const sel = crypto.getRandomValues(new Uint8Array(16));
  const moi = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const pub = new Uint8Array(await crypto.subtle.exportKey("raw", moi.publicKey));
  const commun = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: await cleAppareil(p256dh) }, moi.privateKey, 256));
  const ikm = await derive(commun, oct(auth), colle(te.encode("WebPush: info\0"), oct(p256dh), pub), 32);
  const cle = await crypto.subtle.importKey("raw", await derive(ikm, sel, te.encode("Content-Encoding: aes128gcm\0"), 16), "AES-GCM", false, ["encrypt"]);
  const iv = await derive(ikm, sel, te.encode("Content-Encoding: nonce\0"), 12);
  const corps = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cle, colle(te.encode(texte), new Uint8Array([2]))));
  return colle(sel, new Uint8Array([0, 0, 16, 0, 65]), pub, corps);
}

// ---------- le service : un seul objet, qui garde les appareils et se réveille à l'heure du prochain rappel ----------
export class Rappels extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.jetons = new Map();
    this.debit = new Map();
    ctx.blockConcurrencyWhile(async () => {
      // vu : au moins une notification acceptée pour cet appareil. sans : dates des soirs sans rappel
      this.sql.exec("CREATE TABLE IF NOT EXISTS appareils(endpoint TEXT PRIMARY KEY, p256dh TEXT NOT NULL, auth TEXT NOT NULL, heure INTEGER NOT NULL, fuseau TEXT NOT NULL, sans TEXT NOT NULL, prochain INTEGER NOT NULL, vu INTEGER NOT NULL DEFAULT 0)");
      this.sql.exec("CREATE TABLE IF NOT EXISTS file(id INTEGER PRIMARY KEY AUTOINCREMENT, endpoint TEXT NOT NULL, genre TEXT NOT NULL, limite INTEGER NOT NULL, essais INTEGER NOT NULL DEFAULT 0, apres INTEGER NOT NULL DEFAULT 0)");
      // adresses que le service de notification a déclarées mortes : la page doit en demander une neuve
      this.sql.exec("CREATE TABLE IF NOT EXISTS mortes(endpoint TEXT PRIMARY KEY, quand INTEGER NOT NULL)");
      this.sql.exec("CREATE TABLE IF NOT EXISTS reglages(nom TEXT PRIMARY KEY, valeur TEXT NOT NULL)");
      const [r] = this.sql.exec("SELECT valeur FROM reglages WHERE nom='cles'").toArray();
      let c = r && JSON.parse(r.valeur);
      if (!c) {
        const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
        c = { privee: await crypto.subtle.exportKey("jwk", k.privateKey), publique: b64(await crypto.subtle.exportKey("raw", k.publicKey)) };
        this.sql.exec("INSERT INTO reglages VALUES('cles',?)", JSON.stringify(c));
      }
      this.publique = c.publique;
      this.privee = await crypto.subtle.importKey("jwk", c.privee, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
    });
  }

  // ----- à l'heure : on programme d'abord la suite, on envoie ensuite. Un envoi raté ne peut donc pas arrêter les rappels -----
  async alarm() {
    const t = Date.now();
    for (const a of this.sql.exec("SELECT * FROM appareils WHERE prochain<=?", t).toArray()) {
      if (t - a.prochain < RETARD && !JSON.parse(a.sans).includes(jourLocal(a.prochain, a.fuseau)))
        this.sql.exec("INSERT INTO file(endpoint,genre,limite) VALUES(?,'soir',?)", a.endpoint, a.prochain + RETARD);
      this.sql.exec("UPDATE appareils SET prochain=? WHERE endpoint=?", prochain(a.heure, a.fuseau, t), a.endpoint);
    }
    await this.arme(MIN / 2);
    await this.envoie();
  }
  async arme(marge = 50) {
    const { x } = this.sql.exec("SELECT MIN(x) AS x FROM (SELECT MIN(apres) AS x FROM file UNION ALL SELECT MIN(prochain) FROM appareils)").one();
    if (x === null) await this.ctx.storage.deleteAlarm();
    else await this.ctx.storage.setAlarm(Math.max(Date.now() + marge, x));
  }
  async envoie() {
    if (this.occupe) return;
    this.occupe = true;
    try {
      const t = Date.now();
      this.sql.exec("DELETE FROM file WHERE limite<=? OR endpoint NOT IN (SELECT endpoint FROM appareils)", t);
      const lot = this.sql.exec("SELECT f.*, a.p256dh, a.auth, a.heure, a.vu FROM file f JOIN appareils a ON a.endpoint=f.endpoint WHERE f.apres<=? ORDER BY f.id LIMIT ?", t, LOT).toArray();
      await Promise.all(lot.map(async x => {
        const [code, detail] = await this.pousse(x, t);
        if (code >= 200 && code < 300) {
          this.sql.exec("DELETE FROM file WHERE id=?", x.id);
          this.sql.exec("UPDATE appareils SET vu=1 WHERE endpoint=?", x.endpoint);
          return;
        }
        const refus = code === 404 || code === 410;
        const pause = refus ? (x.vu ? 0 : (essai(this.env).insiste ?? INSISTE)[x.essais]) : !code || code === 429 || code >= 500 ? (essai(this.env).relance ?? RELANCE)[x.essais] : 0;
        console.log(JSON.stringify({ rappel: x.genre, service: new URL(x.endpoint).hostname, code, detail, essais: x.essais + 1, suite: pause ? "nouvel essai dans " + pause + " s" : refus ? "appareil retiré" : "abandon" }));
        if (pause) this.sql.exec("UPDATE file SET essais=essais+1, apres=? WHERE id=?", Date.now() + pause * 1000, x.id);
        else if (refus) { this.retire(x.endpoint); this.sql.exec("INSERT OR REPLACE INTO mortes VALUES(?,?)", x.endpoint, t); }
        else this.sql.exec("DELETE FROM file WHERE id=?", x.id);
      }));
    } finally { this.occupe = false; }
    await this.arme();
  }
  async pousse(x, t) {
    try {
      const r = await fetch(x.endpoint, {
        method: "POST", redirect: "manual", signal: AbortSignal.timeout(10000), body: await chiffre(message(x), x.p256dh, x.auth),
        headers: {
          TTL: String(Math.max(60, Math.round((x.limite - t) / 1000))), Urgency: "high", "Content-Type": "application/octet-stream", "Content-Encoding": "aes128gcm",
          Authorization: "vapid t=" + (await this.jeton(new URL(x.endpoint).origin)) + ", k=" + this.publique,
        },
      });
      return [r.status, r.ok ? "" : (await r.text()).slice(0, 150)];
    } catch (e) { return [0, String(e?.message ?? e).slice(0, 150)]; }
  }
  // un jeton par service, gardé 11 h : Apple refuse qu'on en change trop souvent
  async jeton(aud) {
    const j = this.jetons.get(aud), s = Math.floor(Date.now() / 1000);
    if (j && j.exp - s > 3600) return j.t;
    const exp = s + 12 * 3600, p = b64(te.encode('{"typ":"JWT","alg":"ES256"}')) + "." + b64(te.encode(JSON.stringify({ aud, exp, sub: PAGE })));
    const t = p + "." + b64(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, this.privee, te.encode(p)));
    this.jetons.set(aud, { t, exp });
    return t;
  }

  // ----- un appareil active le rappel, change d'heure, coche sa séance, ou arrête -----
  async note(d, ip) {
    if (this.trop(ip)) return { code: 429 };
    try { await cleAppareil(d.p256dh); } catch { return { code: 400 }; }
    const ligne = e => this.sql.exec("SELECT * FROM appareils WHERE endpoint=?", e).toArray()[0];
    const connu = ligne(d.endpoint), ancien = d.ancien && d.ancien !== d.endpoint ? ligne(d.ancien) : undefined;
    this.sql.exec("DELETE FROM mortes WHERE quand<?", Date.now() - 90 * 1440 * MIN);
    if (this.sql.exec("SELECT 1 FROM mortes WHERE endpoint=?", d.endpoint).toArray().length) return { code: 410 };
    // le navigateur a changé d'adresse tout seul : ses réglages suivent
    const v = d.reprise ? connu ?? ancien : { heure: d.heure, fuseau: d.fuseau, sans: JSON.stringify(d.sans) };
    if (!v) return { code: 404 };
    if (!connu && !ancien && this.sql.exec("SELECT COUNT(*) AS n FROM appareils").one().n >= PLACES) return { code: 503 };
    if (ancien) this.retire(d.ancien);
    const t = Date.now(), meme = connu && connu.heure === v.heure && connu.fuseau === v.fuseau, quand = meme ? connu.prochain : prochain(v.heure, v.fuseau, t);
    this.sql.exec("INSERT OR REPLACE INTO appareils VALUES(?,?,?,?,?,?,?,?)", d.endpoint, d.p256dh, d.auth, v.heure, v.fuseau, v.sans, quand, connu?.vu ?? 0);
    if (d.essai) {
      this.sql.exec("DELETE FROM file WHERE endpoint=? AND genre='essai'", d.endpoint);
      this.sql.exec("INSERT INTO file(endpoint,genre,limite) VALUES(?,'essai',?)", d.endpoint, t + 60 * MIN);
    }
    await this.arme();
    return { code: 200, prochain: quand };
  }
  async arrete(e, ip) {
    if (this.trop(ip)) return { code: 429 };
    this.retire(e);
    this.sql.exec("DELETE FROM mortes WHERE endpoint=?", e);
    await this.arme();
    return { code: 200 };
  }
  retire(e) {
    this.sql.exec("DELETE FROM file WHERE endpoint=?", e);
    this.sql.exec("DELETE FROM appareils WHERE endpoint=?", e);
  }
  cle() { return this.publique; }
  trop(ip) {
    const m = Math.floor(Date.now() / (10 * MIN));
    if (this.tranche !== m) { this.tranche = m; this.debit.clear(); }
    const n = (this.debit.get(ip) ?? 0) + 1;
    this.debit.set(ip, n);
    return n > 100; // large : un opérateur mobile met beaucoup de monde derrière une même adresse
  }
}

// ---------- entrées ----------
const texte = (s, n) => typeof s === "string" && s.length > 0 && s.length <= n;
function adresse(s, env) {
  if (!texte(s, 1000)) return false;
  let u;
  try { u = new URL(s); } catch { return false; }
  return u.host === essai(env).service || (u.protocol === "https:" && !u.port && !u.username && SERVICES.test(u.hostname));
}
const connait = f => { try { new Intl.DateTimeFormat("en-US", { timeZone: f }); return true; } catch { return false; } };
const complet = d => Number.isInteger(d.heure) && d.heure >= 0 && d.heure < 1440 && texte(d.fuseau, 64) && connait(d.fuseau)
  && Array.isArray(d.sans) && d.sans.length <= 60 && d.sans.every(j => typeof j === "string" && /^\d{4}-\d\d-\d\d$/.test(j));

async function corps(req, max) {
  const lecteur = req.body?.getReader(), td = new TextDecoder();
  let s = "", n = 0;
  while (lecteur) {
    const { done, value } = await lecteur.read();
    if (done) break;
    n += value.length;
    if (n > max) { await lecteur.cancel(); return null; }
    s += td.decode(value, { stream: true });
  }
  return s + td.decode();
}

export default {
  async fetch(req, env) {
    const origine = essai(env).origine ?? SITE, chemin = new URL(req.url).pathname;
    const entetes = { "Access-Control-Allow-Origin": origine, Vary: "Origin", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
    const rends = (j, status = 200) => Response.json(j, { status, headers: entetes });
    const service = () => env.RAPPELS.get(env.RAPPELS.idFromName("unique"), { locationHint: "weur" });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...entetes, "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Allow-Headers": "content-type", "Access-Control-Max-Age": "86400" } });
    if (req.method === "GET" && chemin === "/cle") return rends({ cle: await service().cle() });
    if (req.method !== "POST" || !["/rappel", "/arret"].includes(chemin)) return rends({ erreur: "introuvable" }, 404);
    if (req.headers.get("Origin") !== origine) return rends({ erreur: "origine refusée" }, 403);
    const brut = await corps(req, 8192);
    if (brut === null) return rends({ erreur: "trop long" }, 413);
    let d;
    try { d = JSON.parse(brut); } catch { return rends({ erreur: "illisible" }, 400); }
    const ip = req.headers.get("CF-Connecting-IP") ?? "";
    if (!adresse(d?.endpoint, env)) return rends({ erreur: "adresse refusée" }, 400);
    if (chemin === "/arret") { const r = await service().arrete(d.endpoint, ip); return rends({ ok: r.code === 200 }, r.code); }
    if (!texte(d.p256dh, 87) || !/^[\w-]{87}$/.test(d.p256dh) || !texte(d.auth, 22) || !/^[\w-]{22}$/.test(d.auth) || (d.ancien != null && !adresse(d.ancien, env)) || !(d.reprise === true || complet(d))) return rends({ erreur: "demande incomplète" }, 400);
    const r = await service().note({ endpoint: d.endpoint, p256dh: d.p256dh, auth: d.auth, heure: d.heure, fuseau: d.fuseau, sans: d.sans, essai: d.essai === true, ancien: d.ancien ?? null, reprise: d.reprise === true }, ip);
    return rends({ ok: r.code === 200, prochain: r.prochain }, r.code);
  },
};
