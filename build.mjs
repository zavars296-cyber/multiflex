import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import { T, CONTACT, NI_GRADES, NI_COLS, NI_TOP, NI_CHEM, TI_COLS_TOP, TI_TOP, TI_COLS, TI_CHEM, ZTN, PARTNERS } from './src/content.mjs';

const OUT = path.resolve('dist');
const BASE_URL = process.env.BASE_URL || 'https://zavars296-cyber.github.io/multiflex/';
const V = Date.now().toString(36);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync('public', OUT, { recursive: true });

await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2020', outfile: `${OUT}/assets/app.js` });
await build({ entryPoints: ['src/style.css'], bundle: true, minify: true, outfile: `${OUT}/assets/app.css`, external: ['../fonts/*', '../img/*'] });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cell = (v, t) => v === 'BASE' ? `<span class="tag">${t.mat.base}</span>` : v === 'BAL' ? `<span class="tag">${t.mat.balance}</span>` : v === 'REST' ? `<span class="tag">${t.mat.rest}</span>` : v === '–' || v === '' ? '<span class="dash">–</span>' : esc(v);
const colName = (c, t) => c === '*' ? t.mat.other : c;

function chemTable(t, rows, cols) {
  return `<div class="tbl-wrap" tabindex="0"><table class="chem">
<thead><tr><th rowspan="2" class="sticky">${t.mat.grade}</th><th colspan="${cols.length}" class="cap">${t.mat.chem}</th></tr>
<tr>${cols.map((c) => `<th>${colName(c, t)}</th>`).join('')}</tr></thead>
<tbody>${rows.map(([g, vals]) => `<tr><th class="sticky">${esc(g)}</th>${vals.map((v) => `<td>${cell(v, t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function tiChemTable(t) {
  return `<div class="tbl-wrap" tabindex="0"><table class="chem">
<thead><tr><th rowspan="2">${t.mat.no}</th><th rowspan="2" class="sticky">${t.mat.analog}</th><th colspan="${TI_COLS.length}" class="cap">${t.mat.chem}</th></tr>
<tr>${TI_COLS.map((c) => `<th>${colName(c, t)}</th>`).join('')}</tr></thead>
<tbody>${TI_CHEM.map((r) => r.group ? `<tr class="grp"><td colspan="${TI_COLS.length + 2}"><span>${esc(r.group)}</span></td></tr>` : `<tr><td class="num">${r[0]}</td><th class="sticky">${esc(r[1])}</th>${r[2].map((v) => `<td>${cell(v, t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

const icon = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7zm0 4.5A2.5 2.5 0 1 0 12 11.5 2.5 2.5 0 0 0 12 6.5z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5l7 7-7 7-1.4-1.4 4.6-4.6H4v-2h12.2l-4.6-4.6z"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L20.6 7.9l-1.4-1.4z"/></svg>',
};

const ELEMENTS = [['22', 'Ti', 'Titanium', 'Титан'], ['28', 'Ni', 'Nickel', 'Нікель'], ['40', 'Zr', 'Zirconium', 'Цирконій'], ['26', 'Fe', 'Iron', 'Залізо'], ['27', 'Co', 'Cobalt', 'Кобальт'], ['41', 'Nb', 'Niobium', 'Ніобій']];

function page(t) {
  const p = t.lang === 'uk' ? '' : '../';
  const url = BASE_URL + (t.lang === 'uk' ? '' : 'en/');
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&t=m&z=15&output=embed&iwloc=near&hl=${t.lang}`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapQuery)}`;
  const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: t.company, url, logo: BASE_URL + 'img/logo.png', email: CONTACT.email, telephone: '+380676177716', address: { '@type': 'PostalAddress', streetAddress: t.lang === 'uk' ? 'проспект Соборний, 24' : '24 Sobornyi Avenue', addressLocality: t.lang === 'uk' ? 'Запоріжжя' : 'Zaporizhzhia', postalCode: '69063', addressCountry: 'UA' } };

  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<meta name="theme-color" content="#05070d">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="uk" href="${BASE_URL}">
<link rel="alternate" hreflang="en" href="${BASE_URL}en/">
<meta property="og:type" content="website">
<meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:image" content="${BASE_URL}img/og.jpg">
<meta property="og:url" content="${url}">
<link rel="icon" type="image/png" href="${p}img/favicon.png">
<link rel="preload" href="${p}fonts/unbounded-${t.lang === 'uk' ? 'cyrillic' : 'latin'}-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${p}assets/app.css?v=${V}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="skip" href="#main">${t.lang === 'uk' ? 'До змісту' : 'Skip to content'}</a>
<header class="hdr" id="top">
  <div class="hdr-in">
    <a class="brand" href="#top" aria-label="${esc(t.company)}"><img src="${p}img/logo-light.png" alt="MultiFLEX" width="44" height="44"><span><b>MULTIFLEX</b><small>${t.lang === 'uk' ? 'сферичні порошки' : 'spherical powders'}</small></span></a>
    <nav class="nav" id="nav" aria-label="Menu">
      <a href="#tech">${t.nav.tech}</a><a href="#equip">${t.nav.equip}</a><a href="#materials">${t.nav.materials}</a><a href="#partners">${t.nav.partners}</a><a href="#contacts">${t.nav.contacts}</a>
      <a class="nav-phone" href="${CONTACT.phoneHref}">${icon.phone}${CONTACT.phone}</a>
    </nav>
    <div class="hdr-act">
      <a class="lang" href="${t.otherHref}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a>
      <a class="btn btn-sm btn-ghost hdr-call" href="${CONTACT.phoneHref}">${icon.phone}<span>${CONTACT.phone}</span></a>
      <button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i><i></i></button>
    </div>
  </div>
</header>

<main id="main">
<section class="hero" aria-labelledby="h1">
  <canvas id="scene" aria-hidden="true"></canvas>
  <div class="hero-poster" aria-hidden="true"></div>
  <div class="hero-fade" aria-hidden="true"></div>
  <div class="wrap hero-in">
    <p class="kicker"><span class="dot"></span>${t.hero.kicker}</p>
    <h1 id="h1"><span>${t.hero.h1a}</span> <em>${t.hero.h1b}</em></h1>
    <p class="lead">${t.hero.lead}</p>
    <div class="hero-cta">
      <a class="btn btn-primary" href="#materials">${t.hero.cta1}${icon.arrow}</a>
      <a class="btn btn-ghost" href="#contacts">${t.hero.cta2}</a>
    </div>
    <p class="scene-cap">${t.hero.scene}</p>
  </div>
  <div class="wrap stats">
    ${t.hero.stats.map(([n, u, l]) => `<div class="stat"><b>${n}<small>${u}</small></b><span>${l}</span></div>`).join('')}
  </div>
</section>

<div class="ticker" aria-label="${esc(t.elements)}">
  <div class="ticker-track">${Array(2).fill(ELEMENTS.map(([n, s, en, uk]) => `<div class="el"><small>${n}</small><b>${s}</b><span>${t.lang === 'uk' ? uk : en}</span></div>`).join('') + `<p class="ticker-txt">${t.elements}</p>`).join('')}</div>
</div>

<section class="sec" id="tech">
  <div class="wrap grid-2">
    <div class="reveal">
      <p class="eyebrow">${t.tech.eyebrow}</p>
      <h2>${t.tech.h2}</h2>
      ${t.tech.p.slice(0, 2).map((x, i) => `<p class="${i === 1 ? 'big' : ''}">${x}</p>`).join('')}
    </div>
    <div class="reveal">
      ${t.tech.p.slice(2).map((x) => `<p>${x}</p>`).join('')}
    </div>
  </div>
  <div class="wrap">
    <p class="cats-title reveal">${t.tech.catsTitle}</p>
    <ol class="cats">
      ${t.tech.cats.map((c, i) => `<li class="cat reveal tilt" style="--d:${i * 70}ms"><span class="cat-n">0${i + 1}</span><span class="cat-t">${c}</span><span class="cat-orb" aria-hidden="true"></span></li>`).join('')}
    </ol>
    <p class="outro reveal">${icon.check}<span>${t.tech.outro}</span></p>
  </div>
</section>

<section class="sec about" id="about">
  <div class="wrap grid-2 about-in">
    <div class="reveal">
      <h2 class="h2-brand">${t.about.h2}</h2>
      <p class="big">${t.about.p1}</p>
      <p>${t.about.p2}</p>
    </div>
    <figure class="photo reveal tilt">
      <img src="${p}img/potuzhnosti-1.webp" alt="${esc(t.about.caption)}" width="896" height="480" loading="lazy">
      <figcaption>${t.about.caption}</figcaption>
    </figure>
  </div>
</section>

<section class="sec" id="equip">
  <div class="wrap">
    <p class="eyebrow reveal">${t.equip.eyebrow}</p>
    <h2 class="reveal">${t.equip.h2}</h2>
  </div>
  <div class="wrap machine">
    <div class="machine-media reveal">
      <figure class="photo tilt"><img src="${p}img/ucr-4.webp" alt="${esc(t.equip.ucr.h3)}" width="900" height="625" loading="lazy"></figure>
      <div class="badge">PREP</div>
    </div>
    <div class="machine-txt reveal">
      <p class="pill">${t.equip.ucr.tag}</p>
      <h3>${t.equip.ucr.h3}</h3>
      ${t.equip.ucr.p.map((x) => `<p>${x}</p>`).join('')}
      <dl class="specs">${t.equip.ucr.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div>
  </div>
  <div class="wrap">
    <ol class="steps">
      ${t.equip.steps.map(([h, d], i) => `<li class="step reveal" style="--d:${i * 90}ms"><div class="step-ic step-ic-${i + 1}" aria-hidden="true"><i></i><i></i><i></i></div><b><span>0${i + 1}</span> ${h}</b><p>${d}</p></li>`).join('')}
    </ol>
    <p class="note reveal">${t.equip.ucr.gas}</p>
  </div>
  <div class="wrap grid-2 adv">
    <div class="reveal">
      <h3>${t.equip.advH}</h3>
      <ul class="checks">${t.equip.adv.map((a) => `<li>${icon.check}<span>${a}</span></li>`).join('')}</ul>
    </div>
    <div class="reveal card-glass">
      <figure class="photo"><img src="${p}img/perevagy.webp" alt="${esc(t.equip.sieveH)}" width="855" height="445" loading="lazy"></figure>
      <h4>${t.equip.sieveH}</h4>
      <p>${t.equip.sieve}</p>
    </div>
  </div>
  <div class="wrap machine machine-rev">
    <div class="machine-media reveal">
      <figure class="photo tilt"><img src="${p}img/pech.webp" alt="${esc(t.equip.furnace.h3)}" width="1200" height="1100" loading="lazy"></figure>
    </div>
    <div class="machine-txt reveal">
      <h3>${t.equip.furnace.h3}</h3>
      <p>${t.equip.furnace.p}</p>
      <h4>${t.equip.furnace.opsH}</h4>
      <ul class="ops">${t.equip.furnace.ops.map((o, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${o}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="sec materials" id="materials">
  <canvas id="powder" aria-hidden="true"></canvas>
  <div class="wrap mat-head">
    <p class="eyebrow reveal">${t.mat.eyebrow}</p>
    <h2 class="reveal">${t.mat.h2}</h2>
    <p class="big reveal">${t.mat.lead}</p>
  </div>
  <div class="wrap">
    <div class="tabs reveal" role="tablist">
      ${t.mat.tabs.map((x, i) => `<button role="tab" id="tab-${i}" aria-controls="pan-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${x}</button>`).join('')}
    </div>

    <div class="pan" role="tabpanel" id="pan-0" aria-labelledby="tab-0">
      <div class="grid-2 pan-top">
        <div>
          <h3>${t.mat.niGradesH}</h3>
          <div class="grades">${NI_GRADES.map(([g, s]) => `<div class="grade"><b>${esc(g)}</b><span>${esc(s)}</span></div>`).join('')}</div>
        </div>
        <figure class="photo micro"><img src="${p}img/4in1-1.webp" alt="${esc(t.mat.micro)}" width="827" height="618" loading="lazy"><figcaption>${t.mat.micro}</figcaption></figure>
      </div>
      <h3>${t.mat.niTopH}</h3>
      <p class="scroll-hint">${t.mat.scroll}</p>
      ${chemTable(t, NI_TOP, NI_COLS)}
      <h3>${t.mat.niChemH}</h3>
      <p class="scroll-hint">${t.mat.scroll}</p>
      ${chemTable(t, NI_CHEM, NI_COLS)}
      <p class="note">${t.mat.niNote}</p>
    </div>

    <div class="pan" role="tabpanel" id="pan-1" aria-labelledby="tab-1" hidden>
      <div class="grid-2 pan-top">
        <div>
          <h3>${t.mat.tiGradesH}</h3>
          <div class="grades">
            <div class="grade"><b>Grade 1 – 5</b><span>ASTM B988</span></div>
            <div class="grade"><b>ВТ1-0, ВТ3-1, ВТ5, ВТ6, ВТ20</b><span>ГОСТ 19807</span></div>
          </div>
        </div>
        <figure class="photo micro"><img src="${p}img/4in1-2.webp" alt="${esc(t.mat.micro)}" width="998" height="749" loading="lazy"><figcaption>${t.mat.micro}</figcaption></figure>
      </div>
      <h3>${t.mat.tiTopH}</h3>
      <p class="scroll-hint">${t.mat.scroll}</p>
      ${chemTable(t, TI_TOP, TI_COLS_TOP)}
      <h3>${t.mat.tiChemH}</h3>
      <p class="scroll-hint">${t.mat.scroll}</p>
      ${tiChemTable(t)}
      ${t.mat.tiNotes.map((n) => `<p class="note">${n}</p>`).join('')}
    </div>

    <div class="pan" role="tabpanel" id="pan-2" aria-labelledby="tab-2" hidden>
      <h3>${t.mat.ztnH}</h3>
      <p>${t.mat.ztnP}</p>
      <div class="tbl-wrap" tabindex="0"><table class="chem">
        <thead><tr><th rowspan="2" class="sticky">${t.mat.powderGrade}</th><th colspan="4" class="cap">${t.mat.chem}</th></tr><tr>${t.mat.ztnCols.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
        <tbody>${ZTN.map((r) => `<tr><th class="sticky">${r[0]}</th>${r.slice(1).map((v) => `<td>${cell(v, t)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>
      <p class="note">${t.mat.ztnNote}</p>
    </div>

    <div class="pan" role="tabpanel" id="pan-3" aria-labelledby="tab-3" hidden>
      <h3>${t.mat.granH}</h3>
      <div class="gran">
        ${t.mat.granRows.map(([g, r, s], i) => `<div class="gran-row" style="--w:${[8, 14, 22, 30, 40, 52, 66, 82, 100][i]}%"><span class="gran-g">${g}</span><span class="gran-r">${r}</span><span class="gran-bar"><i></i></span><span class="gran-s">${s}<small> ${t.lang === "uk" ? "м²/кг" : "m²/kg"}</small></span></div>`).join('')}
      </div>
      <p class="gran-legend"><span>${t.mat.granCols[0]}</span><span>${t.mat.granCols[1]}</span><span>${t.mat.granCols[2]}</span></p>
      <p class="note">${t.mat.granNote}</p>
    </div>

    <div class="microscopy reveal">
      <h3>${t.mat.microH}</h3>
      <div class="micro-row">
        <figure class="photo wide"><img src="${p}img/about.webp" alt="${esc(t.mat.micro)}" width="1400" height="450" loading="lazy"></figure>
        ${['small-1', 'titan-micro-1', 'titan-micro-2', 'titan-micro-3', 'titan-micro-4'].map((f) => `<figure class="photo sq"><img src="${p}img/${f}.webp" alt="${esc(t.mat.micro)}" width="251" height="211" loading="lazy"></figure>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="sec" id="partners">
  <div class="wrap">
    <h2 class="reveal">${t.partners.h2} <span class="muted">${t.partners.sub}</span></h2>
  </div>
  <div class="logos" aria-label="${t.partners.h2}">
    <div class="logos-track">${Array(2).fill(PARTNERS.map(([f, n]) => `<div class="logo-card"><img src="${p}img/${f}" alt="${esc(n)}"></div>`).join('')).join('')}</div>
  </div>
</section>

<section class="sec contact" id="contacts">
  <div class="wrap grid-2">
    <div class="reveal">
      <h2>${t.contact.h2}</h2>
      <p class="big">${t.contact.lead}</p>
      <ul class="cinfo">
        <li><a href="${CONTACT.phoneHref}">${icon.phone}<span><small>${t.contact.phone}</small>${CONTACT.phone}</span></a></li>
        <li><a href="mailto:${CONTACT.email}">${icon.mail}<span><small>${t.contact.email}</small>${CONTACT.email}</span></a></li>
        <li><a href="${mapLink}" target="_blank" rel="noopener">${icon.pin}<span><small>${t.contact.addr}</small>${t.address}</span></a></li>
      </ul>
    </div>
    <form class="form card-glass reveal" id="req" data-subject="${esc(t.contact.form.subject)}" data-email="${CONTACT.email}">
      <h3>${t.contact.form.h}</h3>
      <label><span>${t.contact.form.name}</span><input name="name" required autocomplete="organization"></label>
      <label><span>${t.contact.form.contact}</span><input name="contact" required autocomplete="tel"></label>
      <div class="row3">
        <label><span>${t.contact.form.grade}</span><input name="grade" placeholder="Ti-6Al-4V"></label>
        <label><span>${t.contact.form.frac}</span><input name="frac" placeholder="15–53"></label>
        <label><span>${t.contact.form.qty}</span><input name="qty" inputmode="numeric"></label>
      </div>
      <label><span>${t.contact.form.msg}</span><textarea name="msg" rows="3"></textarea></label>
      <button class="btn btn-primary" type="submit">${t.contact.form.send}${icon.arrow}</button>
      <p class="hint">${t.contact.form.hint}</p>
    </form>
  </div>
  <div class="wrap">
    <div class="map reveal">
      <iframe title="${esc(t.address)}" src="${mapSrc}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <a class="btn btn-sm btn-primary map-btn" href="${mapLink}" target="_blank" rel="noopener">${icon.pin}${t.contact.route}</a>
    </div>
  </div>
</section>
</main>

<footer class="ftr">
  <div class="wrap ftr-in">
    <div class="brand"><img src="${p}img/logo-light.png" alt="" width="40" height="40"><span><b>${t.company}</b><small>${t.address}</small></span></div>
    <div class="ftr-links"><a href="${CONTACT.phoneHref}">${CONTACT.phone}</a><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
    <p class="copy">© ${new Date().getFullYear()} ${t.company}. ${t.footer.rights}</p>
  </div>
</footer>
<a class="fab" href="${CONTACT.phoneHref}" aria-label="${t.call}">${icon.phone}</a>
<script type="module" src="${p}assets/app.js?v=${V}"></script>
</body>
</html>`;
}

fs.writeFileSync(`${OUT}/index.html`, page(T.uk));
fs.mkdirSync(`${OUT}/en`, { recursive: true });
fs.writeFileSync(`${OUT}/en/index.html`, page(T.en));
fs.writeFileSync(`${OUT}/.nojekyll`, '');
fs.writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${BASE_URL}sitemap.xml\n`);
fs.writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${BASE_URL}</loc></url><url><loc>${BASE_URL}en/</loc></url></urlset>\n`);
console.log('built', V);
