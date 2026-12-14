import { MCLDZ_CONFIG } from './config';
import type { NetsecureProLicense } from './license';
import { sanitize, stripTagsAndScripts } from './security';
import { getRuntimeSettings, type McldzRealSettings } from './settings';
import { WILAYAS_58 } from './wilayas';

export interface ProductWebsiteOptions {
  brandTitle?: string;
  tagline?: string;
  versionLabel?: string;
  authorName?: string;
  signature?: string;
  orcid?: string;
  footerSignature?: string;
  accentHex?: string;
  settings?: McldzRealSettings;
  license?: NetsecureProLicense;
}

function cleanText(raw: unknown, maxLen: number): string {
  return sanitize(stripTagsAndScripts(raw, maxLen), maxLen);
}

export function buildProductWebsiteHtml(options: ProductWebsiteOptions = {}): string {
  const settings = options.settings ?? getRuntimeSettings();
  const brandTitle =
    cleanText(options.brandTitle || settings.core.productName || 'MCL_MILYES', 48) ||
    'MCL_MILYES';
  const subtitle = cleanText(
    options.tagline ||
      'Suite logicielle algérienne pour générer, sécuriser et déployer des applications web autonomes sans dépendance Cloud.',
    220,
  );
  const versionLabel = cleanText(
    options.versionLabel || `vun27 PUBLIC · ${settings.core.runtimeTag || MCLDZ_CONFIG.runtimeTag}`,
    48,
  );
  const certification = cleanText(
    settings.core.certification || MCLDZ_CONFIG.certification,
    40,
  );
  const signature = cleanText(options.signature || 'ZOUBIROU-IA-2025', 40);
  const orcid = cleanText(options.orcid || '0009-0007-7571-3178', 40);
  const authorName = cleanText(
    options.authorName || 'Mohammed Ilyes Zoubirou — NetSecurePro IA',
    72,
  );
  const footerSignature = cleanText(
    options.footerSignature ||
      settings.forge.footerSignature ||
      'NetSecurePro IA — IA22 — Z-CORE · Sans Cloud. Sans Docker. Sans Fuite.',
    100,
  );
  const accentHex =
    options.accentHex && /^#[0-9a-fA-F]{6}$/.test(options.accentHex)
      ? options.accentHex
      : '#E95420';
  const licenseEdition = cleanText(
    options.license?.edition || 'AI23N-INNOVATION-PRO',
    40,
  );
  const licenseId = cleanText(
    options.license?.licenseId || 'NSP-AI23N-2026-DZ-001',
    40,
  );

  const wilayaOptionsJson = JSON.stringify(
    WILAYAS_58.map((w) => ({
      code: w.code,
      name: w.name,
      region: w.region,
      fee: w.shippingFeeDzd,
    })),
  ).replace(/</g, '\\u003c');

  const cibPrefixes = settings.payments.cibPrefixes.join(', ');
  const edahabiaPrefixes = settings.payments.edahabiaPrefixes.join(', ');
  const shortCodes = `Mobilis ${settings.payments.shortCodes.Mobilis} · Djezzy ${settings.payments.shortCodes.Djezzy} · Ooredoo ${settings.payments.shortCodes.Ooredoo}`;

  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${brandTitle} — Forge Studio DZ · Architecture & Produit</title>
  <meta name="description" content="${subtitle}" />
  <style>
    :root {
      --bg-canvas: #090d16;
      --bg-surface: #0f172a;
      --bg-elevated: #131c31;
      --border-hairline: rgba(148, 163, 184, 0.16);
      --border-strong: rgba(148, 163, 184, 0.28);
      --text-primary: #f8fafc;
      --text-secondary: #cbd5e1;
      --text-muted: #94a3b8;
      --accent: ${accentHex};
      --accent-hover: #d24717;
      --ok: #10b981;
      --warn: #f59e0b;
      --err: #ef4444;
      --font-display: 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --font-body: 'DM Sans', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
      --radius: 12px;
      --max-w: 1200px;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background: var(--bg-canvas);
      color: var(--text-primary);
      font-family: var(--font-body);
      font-size: 16px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    a { color: inherit; text-decoration: none; }
    button, input, select { font-family: inherit; }

    /* Top Bar Contract: strict 1 row, 3 zones, gap 32px */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(9, 13, 22, 0.92);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border-hairline);
    }
    .topbar-inner {
      max-width: var(--max-w);
      margin: 0 auto;
      height: 64px;
      padding: 0 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 32px;
    }
    .wordmark {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 18px;
      letter-spacing: -0.02em;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .topnav {
      display: flex;
      align-items: center;
      gap: 28px;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-secondary);
    }
    .topnav a {
      white-space: nowrap;
      flex-shrink: 0;
      padding: 4px 0;
      border-bottom: 1px solid transparent;
      transition: color 160ms ease, border-color 160ms ease;
    }
    .topnav a:hover {
      color: var(--text-primary);
      border-bottom-color: var(--accent);
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 40px;
      padding: 10px 20px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      white-space: nowrap;
      flex-shrink: 0;
      cursor: pointer;
      border: 1px solid transparent;
      transition: background-color 160ms ease, border-color 160ms ease, transform 160ms ease;
    }
    .btn:focus-visible, input:focus-visible, select:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
    .btn-primary {
      background: var(--accent);
      color: #ffffff;
    }
    .btn-primary:hover { background: var(--accent-hover); }
    .btn-secondary {
      background: var(--bg-surface);
      border-color: var(--border-strong);
      color: var(--text-primary);
    }
    .btn-secondary:hover { background: var(--bg-elevated); }

    .topbar-cta-short { display: none; }

    @media (max-width: 820px) {
      .topnav { display: none; }
      .topbar-inner { gap: 12px; padding: 0 16px; }
    }
    @media (max-width: 520px) {
      .wordmark { font-size: 15px; }
      .topbar-cta { padding: 8px 12px; font-size: 12px; min-height: 36px; }
      .topbar-cta-full { display: none; }
      .topbar-cta-short { display: inline; }
    }

    .wrap {
      max-width: var(--max-w);
      margin: 0 auto;
      padding: 0 24px;
    }
    @media (max-width: 640px) { .wrap { padding: 0 16px; } }

    /* Hero */
    .hero-section {
      padding: 64px 0 48px;
      border-bottom: 1px solid var(--border-hairline);
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 48px;
      align-items: stretch;
    }
    @media (max-width: 960px) {
      .hero-grid { grid-template-columns: 1fr; gap: 32px; }
      .hero-section { padding: 40px 0 36px; }
    }
    .meta-line {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      font-size: 13px;
      font-family: var(--font-mono);
      color: var(--text-muted);
      margin-bottom: 18px;
    }
    .hero-grid > *, .bento > *, .split-2 > *, .form-grid > *, .kpi-strip > * {
      min-width: 0;
    }
    h1 {
      font-family: var(--font-display);
      font-size: clamp(2rem, 3.8vw, 3.25rem);
      line-height: 1.1;
      letter-spacing: -0.025em;
      text-wrap: balance;
      max-width: 22ch;
      margin-bottom: 20px;
    }
    .hero-lead {
      font-size: 17px;
      line-height: 1.65;
      color: var(--text-secondary);
      max-width: 62ch;
      margin-bottom: 28px;
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 20px;
    }
    .text-link {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-secondary);
      border-bottom: 1px solid var(--border-strong);
      padding-bottom: 2px;
      transition: color 160ms ease, border-color 160ms ease;
    }
    .text-link:hover {
      color: var(--text-primary);
      border-bottom-color: var(--accent);
    }

    .schematic-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius);
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
    .schematic-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 12px;
      font-family: var(--font-mono);
      color: var(--text-muted);
      padding-bottom: 12px;
      border-bottom: 1px solid var(--border-hairline);
    }
    .schematic-svg {
      width: 100%;
      height: auto;
      display: block;
    }

    /* 4-column KPI strip below hero split */
    .kpi-strip {
      margin-top: 48px;
      padding-top: 28px;
      border-top: 1px solid var(--border-hairline);
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }
    @media (max-width: 820px) {
      .kpi-strip { grid-template-columns: repeat(2, 1fr); gap: 20px; }
    }
    .kpi-value {
      font-family: var(--font-mono);
      font-variant-numeric: tabular-nums;
      font-size: 26px;
      font-weight: 600;
      color: var(--text-primary);
      letter-spacing: -0.02em;
    }
    .kpi-label {
      margin-top: 4px;
      font-size: 13px;
      color: var(--text-muted);
    }

    /* Sections */
    .section {
      padding: 64px 0;
      border-bottom: 1px solid var(--border-hairline);
    }
    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 32px;
    }
    .section-kicker {
      font-size: 13px;
      font-family: var(--font-mono);
      color: var(--accent);
      margin-bottom: 6px;
    }
    h2 {
      font-family: var(--font-display);
      font-size: clamp(1.5rem, 2.5vw, 2.15rem);
      line-height: 1.2;
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    .section-sub {
      font-size: 15px;
      color: var(--text-secondary);
      max-width: 60ch;
    }

    /* Asymmetric Bento Grid */
    .bento {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }
    @media (max-width: 920px) { .bento { grid-template-columns: 1fr; } }
    .span-2 { grid-column: span 2; }
    @media (max-width: 920px) { .span-2 { grid-column: span 1; } }

    .surface {
      background: var(--bg-surface);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .surface-title {
      font-family: var(--font-display);
      font-size: 18px;
      font-weight: 700;
      line-height: 1.3;
    }
    .surface-desc {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    /* Interactive Segmented Control */
    .seg-bar {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 4px;
      padding: 4px;
      border-radius: 8px;
      background: var(--bg-canvas);
      border: 1px solid var(--border-hairline);
      width: fit-content;
    }
    .seg-btn {
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      background: transparent;
      color: var(--text-muted);
      border: none;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 150ms ease, color 150ms ease;
    }
    .seg-btn[aria-selected="true"] {
      background: var(--bg-elevated);
      color: var(--text-primary);
    }

    .code-panel {
      background: #060910;
      border: 1px solid var(--border-hairline);
      border-radius: 8px;
      padding: 16px;
      font-family: var(--font-mono);
      font-size: 12.5px;
      line-height: 1.65;
      color: #e2e8f0;
      overflow-x: auto;
      max-width: 100%;
    }

    /* Interactive Tool Inputs inside cards */
    .field-label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
      margin-bottom: 6px;
    }
    .field {
      width: 100%;
      min-height: 40px;
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid var(--border-strong);
      background: var(--bg-canvas);
      color: var(--text-primary);
      font-size: 13.5px;
    }
    .mono {
      font-family: var(--font-mono);
      font-variant-numeric: tabular-nums;
    }

    .inline-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .mini-btn {
      padding: 6px 10px;
      border-radius: 6px;
      border: 1px solid var(--border-strong);
      background: var(--bg-canvas);
      color: var(--text-secondary);
      font-size: 12px;
      font-family: var(--font-mono);
      cursor: pointer;
      white-space: nowrap;
    }
    .mini-btn:hover { color: var(--text-primary); border-color: var(--accent); }

    .result-line {
      font-size: 12.5px;
      font-family: var(--font-mono);
      padding: 10px 12px;
      border-radius: 8px;
      background: var(--bg-canvas);
      border: 1px solid var(--border-hairline);
      color: var(--text-secondary);
    }
    .status-ok { color: var(--ok); }
    .status-err { color: var(--err); }

    /* Table */
    .table-wrap {
      width: 100%;
      overflow-x: auto;
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius);
      background: var(--bg-surface);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 14px;
    }
    th, td {
      padding: 14px 18px;
      border-bottom: 1px solid var(--border-hairline);
      vertical-align: top;
    }
    th {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-muted);
      background: rgba(6, 9, 16, 0.45);
    }
    tr:last-child td { border-bottom: none; }

    /* Split Specs + Wilaya Calculator */
    .split-2 {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr;
      gap: 24px;
      align-items: start;
    }
    @media (max-width: 920px) { .split-2 { grid-template-columns: 1fr; } }

    /* Contact / Deployment Request Form */
    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }
    @media (max-width: 640px) { .form-grid { grid-template-columns: 1fr; } }

    .footer {
      padding: 40px 0;
      font-size: 13px;
      color: var(--text-muted);
    }
    .footer-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="#top" class="wordmark">${brandTitle}</a>
      <nav class="topnav" aria-label="Navigation principale">
        <a href="#architecture">Architecture</a>
        <a href="#capacites">Capacités</a>
        <a href="#specifications">Spécifications</a>
        <a href="#deploiement">Déploiement</a>
      </nav>
      <a href="#deploiement" class="btn btn-primary topbar-cta">
        <span class="topbar-cta-full">Demander un déploiement</span>
        <span class="topbar-cta-short">Déploiement</span>
      </a>
    </div>
  </header>

  <main id="top">
    <!-- Section 1: Proposition -->
    <section class="hero-section">
      <div class="wrap">
        <div class="hero-grid">
          <div>
            <div class="meta-line">
              <span>Forge Studio DZ</span>
              <span aria-hidden="true">·</span>
              <span>${versionLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Certification ${certification}</span>
            </div>
            <h1>Ingénierie web souveraine et autonome pour le marché algérien.</h1>
            <p class="hero-lead">${subtitle}</p>
            <div class="hero-actions">
              <a href="#capacites" class="btn btn-primary">Explorer les capacités</a>
              <a href="#specifications" class="text-link">Spécifications techniques & 58 Wilayas</a>
            </div>
          </div>

          <aside class="schematic-card" aria-label="Schéma du pipeline MCL_MILYES">
            <div class="schematic-head">
              <span>Pipeline déterministe mcldz</span>
              <span>Doctrine IA22 · IP 0.0.0.0</span>
            </div>
            <svg class="schematic-svg" viewBox="0 0 490 250" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Architecture du pipeline en 5 étapes">
              <rect x="8" y="14" width="222" height="54" rx="8" fill="#090D16" stroke="rgba(148,163,184,0.28)" />
              <text x="20" y="36" fill="#F8FAFC" font-size="12" font-weight="700" font-family="system-ui, sans-serif">01. Entrée &amp; Pare-feu XSS</text>
              <text x="20" y="54" fill="#94A3B8" font-size="10.5" font-family="monospace">sanitize() · +213 5/6/7 E.164</text>

              <rect x="260" y="14" width="222" height="54" rx="8" fill="#090D16" stroke="rgba(148,163,184,0.28)" />
              <text x="272" y="36" fill="#F8FAFC" font-size="12" font-weight="700" font-family="system-ui, sans-serif">02. Analyseur Sectoriel</text>
              <text x="272" y="54" fill="#94A3B8" font-size="10.5" font-family="monospace">5 secteurs DZ · Tarif DZD</text>

              <path d="M230 41 H256" stroke="${accentHex}" stroke-width="2" />
              <polygon points="254,37 260,41 254,45" fill="${accentHex}" />

              <rect x="260" y="98" width="222" height="54" rx="8" fill="#090D16" stroke="rgba(148,163,184,0.28)" />
              <text x="272" y="120" fill="#F8FAFC" font-size="12" font-weight="700" font-family="system-ui, sans-serif">03. Synthèse SVG &amp; CIB</text>
              <text x="272" y="138" fill="#94A3B8" font-size="10.5" font-family="monospace">Luhn · BIN SATIM / Edahabia</text>

              <path d="M371 68 V94" stroke="${accentHex}" stroke-width="2" />
              <polygon points="367,92 371,98 375,92" fill="${accentHex}" />

              <rect x="8" y="98" width="222" height="54" rx="8" fill="#090D16" stroke="rgba(148,163,184,0.28)" />
              <text x="20" y="120" fill="#F8FAFC" font-size="12" font-weight="700" font-family="system-ui, sans-serif">04. Compilateur HTML5</text>
              <text x="20" y="138" fill="#94A3B8" font-size="10.5" font-family="monospace">Autonome · Zéro dépendance</text>

              <path d="M260 125 H234" stroke="${accentHex}" stroke-width="2" />
              <polygon points="236,121 230,125 236,129" fill="${accentHex}" />

              <rect x="8" y="182" width="474" height="54" rx="8" fill="#090D16" stroke="${accentHex}" stroke-opacity="0.7" />
              <text x="20" y="204" fill="#F8FAFC" font-size="12" font-weight="700" font-family="system-ui, sans-serif">05. Livrables Certifiés AI23N (.HTML · .BIN · .PKG)</text>
              <text x="20" y="222" fill="#CBD5E1" font-size="10" font-family="monospace">41 49 32 33 4E · ${signature} · ${licenseEdition}</text>

              <path d="M119 152 V178" stroke="${accentHex}" stroke-width="2" />
              <polygon points="115,176 119,182 123,176" fill="${accentHex}" />
            </svg>
            <div class="meta-line" style="margin-bottom:0;">
              <span>ORCID ${orcid}</span>
              <span aria-hidden="true">·</span>
              <span>Signature ${signature}</span>
            </div>
          </aside>
        </div>

        <div class="kpi-strip">
          <div>
            <div class="kpi-value">58 Wilayas</div>
            <div class="kpi-label">Couverture logistique 01 Adrar à 58 El Meniaa</div>
          </div>
          <div>
            <div class="kpi-value">100 % Local</div>
            <div class="kpi-label">0 appel Cloud externe · 0 fuite de données</div>
          </div>
          <div>
            <div class="kpi-value">82 / 82</div>
            <div class="kpi-label">Tests unitaires vérifiés sur le noyau mcldz</div>
          </div>
          <div>
            <div class="kpi-value">AI23N v2.3</div>
            <div class="kpi-label">Archives binaires .BIN et paquets autonomes .PKG</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Capacités & Mécanismes -->
    <section id="capacites" class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="section-kicker">Architecture &amp; Modules</div>
            <h2>Capacités techniques intégrées</h2>
          </div>
          <p class="section-sub">
            Chaque composant fonctionne sans dépendance réseau externe : validation mathématique locale, échappement strict et sérialisation déterministe.
          </p>
        </div>

        <div class="bento">
          <!-- 01. Interactive Pipeline Inspector (col-span-2) -->
          <article id="architecture" class="surface span-2">
            <div>
              <h3 class="surface-title">01. Inspecteur de chaîne de compilation mcldz</h3>
              <p class="surface-desc" style="margin-top:6px;">
                Sélectionnez une couche du noyau pour inspecter ses garanties techniques et son format de sortie.
              </p>
            </div>

            <div class="seg-bar" role="tablist" aria-label="Couches du pipeline">
              <button type="button" class="seg-btn" role="tab" aria-selected="true" data-stage="security">Sécurité XSS &amp; +213</button>
              <button type="button" class="seg-btn" role="tab" aria-selected="false" data-stage="analyzer">Analyseur 5 Secteurs</button>
              <button type="button" class="seg-btn" role="tab" aria-selected="false" data-stage="archive">Archives .BIN &amp; .PKG</button>
              <button type="button" class="seg-btn" role="tab" aria-selected="false" data-stage="license">Licence AI23N</button>
            </div>

            <pre id="stageOutput" class="code-panel"></pre>
          </article>

          <!-- 02. Interactive CIB / Edahabia Luhn & BIN Checker -->
          <article class="surface">
            <div>
              <h3 class="surface-title">02. Contrôle Luhn &amp; BIN SATIM / Edahabia</h3>
              <p class="surface-desc" style="margin-top:6px;">
                Simulation locale uniquement : aucune carte réelle n’est stockée ni transmise.
              </p>
            </div>

            <div>
              <label for="binInput" class="field-label">Numéro de carte de test (16 chiffres)</label>
              <input id="binInput" type="text" class="field mono" value="6280 5800 0000 0045" maxlength="23" />
            </div>

            <div class="inline-actions">
              <button type="button" class="mini-btn" data-test-card="6280 1100 0000 0008">Test CIB 6280</button>
              <button type="button" class="mini-btn" data-test-card="6280 5800 0000 0045">Test Edahabia 628058</button>
              <button type="button" class="mini-btn" data-test-card="4021 0000 0000 0016">Test CIB 4021</button>
            </div>

            <div id="binResult" class="result-line" aria-live="polite"></div>
          </article>

          <!-- 03. Sovereignty & Data Format -->
          <article class="surface">
            <div>
              <h3 class="surface-title">03. Gouvernance locale &amp; AuditChain</h3>
              <p class="surface-desc" style="margin-top:6px;">
                Le client conserve sa copie, ses leads JSON/CSV et son certificat cryptographique signé sur son propre poste ou serveur.
              </p>
            </div>
            <div class="result-line">
              <div>Licence active : <strong>${licenseEdition}</strong></div>
              <div>Identifiant : <span class="mono">${licenseId}</span></div>
              <div>Préfixes CIB : <span class="mono">${sanitize(cibPrefixes, 40)}</span></div>
              <div>Préfixes Edahabia : <span class="mono">${sanitize(edahabiaPrefixes, 40)}</span></div>
            </div>
          </article>

          <!-- 04. Telecom & Batch Engine -->
          <article class="surface span-2">
            <div>
              <h3 class="surface-title">04. Déploiement Batch 58 Wilayas &amp; Opérateurs DZ</h3>
              <p class="surface-desc" style="margin-top:6px;">
                Compilation en lot multi-secteurs vers <span class="mono">data/builds/</span> avec génération simultanée du manifeste, de la page HTML5 autonome et de l’exécutable binaire AI23N.
              </p>
            </div>
            <div class="result-line">
              <div>Codes courts opérateurs configurés : <span class="mono">${sanitize(shortCodes, 90)}</span></div>
              <div>Plafond paiement DZD : <span class="mono">${settings.payments.minAmountDzd.toLocaleString('fr-FR')} — ${settings.payments.maxAmountDzd.toLocaleString('fr-FR')} DZD</span></div>
              <div>Plafond SMS Crédit : <span class="mono">${settings.payments.smsMaxAmountDzd.toLocaleString('fr-FR')} DZD</span> · Commission : <span class="mono">${settings.payments.smsFeeRatePercent}%</span></div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 3: Proof & Technical Specifications + Wilaya Calculator -->
    <section id="specifications" class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="section-kicker">Spécifications vérifiées</div>
            <h2>Standards du noyau &amp; calcul logistique 58 Wilayas</h2>
          </div>
          <p class="section-sub">
            Données techniques mesurées sur l’environnement de référence et barème officiel de livraison par région.
          </p>
        </div>

        <div class="split-2">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Sous-système</th>
                  <th>Mécanisme appliqué</th>
                  <th>Garantie / Seuil</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Assainissement entrées</td>
                  <td>Suppression <span class="mono">&lt;script&gt;</span> &amp; encodage entités HTML/SVG</td>
                  <td class="mono">0 vecteur XSS réfléchi</td>
                </tr>
                <tr>
                  <td>Validation bancaire simulée</td>
                  <td>Préfixes BIN SATIM / Algérie Poste + algorithme Luhn</td>
                  <td class="mono">Masquage XXXX **** XXXX YYYY</td>
                </tr>
                <tr>
                  <td>Normalisation télécom DZ</td>
                  <td>Formatage strict mobile <span class="mono">05/06/7</span> vers E.164</td>
                  <td class="mono">+213 XX XX XX XX</td>
                </tr>
                <tr>
                  <td>Archive binaire .BIN</td>
                  <td>En-tête <span class="mono">41 49 32 33 4E 00 02 03</span> + payload UTF-8</td>
                  <td class="mono">Déterministe · Hors-ligne</td>
                </tr>
                <tr>
                  <td>Paquet autonome .PKG</td>
                  <td>Enveloppe JSON signée + runtime exécutable <span class="mono">/prompt</span></td>
                  <td class="mono">Intégrité SHA-256 vérifiable</td>
                </tr>
              </tbody>
            </table>
          </div>

          <aside class="surface">
            <div>
              <h3 class="surface-title">Simulateur logistique 58 Wilayas</h3>
              <p class="surface-desc" style="margin-top:4px;">
                Estimez les frais d’expédition et le total commande en DZD par wilaya.
              </p>
            </div>
            <div>
              <label for="wilayaSelect" class="field-label">Wilaya de destination</label>
              <select id="wilayaSelect" class="field"></select>
            </div>
            <div>
              <label for="orderAmountInput" class="field-label">Montant produit (DZD)</label>
              <input id="orderAmountInput" type="number" min="500" max="2000000" step="100" value="7900" class="field mono" />
            </div>
            <div id="wilayaSummary" class="result-line" aria-live="polite"></div>
          </aside>
        </div>
      </div>
    </section>

    <!-- Section 4: Conversion / Technical Deployment Request -->
    <section id="deploiement" class="section" style="border-bottom:none;">
      <div class="wrap">
        <div class="split-2">
          <div>
            <div class="section-kicker">Déploiement &amp; Licence</div>
            <h2>Préparer une fiche de déploiement local</h2>
            <p class="section-sub" style="margin-top:12px;">
              Renseignez les coordonnées de votre organisation pour générer un bon de configuration local prêt à être importé dans MCL_MILYES — Forge Studio DZ.
            </p>
            <div class="result-line" style="margin-top:24px;">
              <div><strong>Auteur :</strong> ${authorName}</div>
              <div><strong>Signature :</strong> <span class="mono">${signature}</span></div>
              <div><strong>ORCID :</strong> <span class="mono">${orcid}</span></div>
              <div><strong>Doctrine :</strong> Aucune transmission Cloud. Génération locale immédiate.</div>
            </div>
          </div>

          <form id="deployForm" class="surface" novalidate>
            <h3 class="surface-title">Fiche de mise en service produit</h3>
            <div class="form-grid">
              <div>
                <label for="orgInput" class="field-label">Organisation / Marque</label>
                <input id="orgInput" type="text" required placeholder="Ex: Atelier Atlas DZ" class="field" />
              </div>
              <div>
                <label for="phoneInput" class="field-label">Mobile DZ (+213 / 05-06-07)</label>
                <input id="phoneInput" type="tel" required placeholder="0550 12 34 56" class="field mono" />
              </div>
            </div>
            <div class="form-grid">
              <div>
                <label for="editionSelect" class="field-label">Édition AI23N</label>
                <select id="editionSelect" class="field">
                  <option value="AI23N-EXEC-LOCAL">AI23N-EXEC-LOCAL (365j)</option>
                  <option value="AI23N-INNOVATION-PRO" selected>AI23N-INNOVATION-PRO (365j)</option>
                  <option value="AI23N-ENTERPRISE-58W">AI23N-ENTERPRISE-58W (730j)</option>
                </select>
              </div>
              <div>
                <label for="formWilayaSelect" class="field-label">Wilaya principale</label>
                <select id="formWilayaSelect" class="field"></select>
              </div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Générer la fiche technique locale</button>
            <div id="deployFeedback" class="result-line" style="display:none;" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap footer-inner">
      <div>
        <strong style="color:var(--text-primary);">${brandTitle}</strong> · ${footerSignature}
      </div>
      <div class="mono">
        Signature ${signature} · ORCID ${orcid} · ${versionLabel}
      </div>
    </div>
  </footer>

  <script>
    (function() {
      const WILAYAS = ${wilayaOptionsJson};
      const STAGES = {
        security: [
          '[Couche 01] Pare-feu applicatif mcldz/security.ts',
          'stripTagsAndScripts(input, maxLen) -> suppression <script>, on*= et javascript:',
          'normalizeAlgerianPhone("0554 12 88 90") -> "+213 5 54 12 88 90" (Ooredoo)',
          'validateHexColor("#E95420") -> contrôle strict /^#[0-9a-fA-F]{6}$/'
        ].join('\\n'),
        analyzer: [
          '[Couche 02] Analyseur sectoriel mcldz/analyzer.ts',
          'Secteurs : E-Commerce | Services | Tech & SaaS | Restauration | Éducation',
          'Extraction pondérée des mots-clés métiers et estimation tarifaire DZD',
          'Couverture géographique : 58 wilayas officielles (01 Adrar -> 58 El Meniaa)'
        ].join('\\n'),
        archive: [
          '[Couche 03] Empaquetage binaire AI23N (generator.ts)',
          'Header .BIN : 41 49 32 33 4E 00 02 03 (AI23N v2.3)',
          'Header .PKG : 41 49 32 33 4E 2D 50 4B 47 00 (AI23N-PKG)',
          'Sortie HTML5 autonome sans dépendance CDN ni runtime serveur requis'
        ].join('\\n'),
        license: [
          '[Couche 04] Gouvernance NETSECUREPRO IA (license.ts)',
          'Édition : ${licenseEdition} | ID : ${licenseId}',
          'Signature : ${signature} | ORCID : ${orcid}',
          'Règle : 100 % local, aucune collecte bancaire ni télémétrie Cloud'
        ].join('\\n')
      };

      const stageOutput = document.getElementById('stageOutput');
      const tabBtns = Array.from(document.querySelectorAll('.seg-btn[data-stage]'));
      function setStage(key) {
        stageOutput.textContent = STAGES[key] || STAGES.security;
        tabBtns.forEach(function(btn) {
          btn.setAttribute('aria-selected', String(btn.getAttribute('data-stage') === key));
        });
      }
      tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          setStage(btn.getAttribute('data-stage') || 'security');
        });
      });
      setStage('security');

      // Luhn & BIN Checker
      const binInput = document.getElementById('binInput');
      const binResult = document.getElementById('binResult');
      function luhnOk(digits) {
        if (!/^\\d{13,19}$/.test(digits)) return false;
        let sum = 0;
        let dbl = false;
        for (let i = digits.length - 1; i >= 0; i--) {
          let d = parseInt(digits[i], 10);
          if (dbl) {
            d *= 2;
            if (d > 9) d -= 9;
          }
          sum += d;
          dbl = !dbl;
        }
        return sum % 10 === 0;
      }
      function updateBinCheck() {
        const digits = (binInput.value || '').replace(/\\D+/g, '');
        if (digits.length < 13) {
          binResult.innerHTML = '<span class="status-err">Saisissez au moins 13 chiffres pour contrôler le BIN et Luhn.</span>';
          return;
        }
        const network = digits.startsWith('628058') || digits.startsWith('6036')
          ? 'Edahabia (Algérie Poste)'
          : (digits.startsWith('6280') || digits.startsWith('4021') || digits.startsWith('4539'))
            ? 'CIB Interbancaire (SATIM)'
            : 'Réseau personnalisé';
        const valid = luhnOk(digits);
        const masked = digits.slice(0, 4) + ' **** **** ' + digits.slice(-4);
        binResult.innerHTML =
          '<div>Réseau : <strong>' + network + '</strong></div>' +
          '<div>Masque : <span class="mono">' + masked + '</span></div>' +
          '<div>Contrôle Luhn : <strong class="' + (valid ? 'status-ok' : 'status-err') + '">' +
          (valid ? 'VALIDE (clé conforme)' : 'INVALIDE (clé incorrecte)') + '</strong></div>';
      }
      binInput.addEventListener('input', updateBinCheck);
      Array.from(document.querySelectorAll('[data-test-card]')).forEach(function(btn) {
        btn.addEventListener('click', function() {
          binInput.value = btn.getAttribute('data-test-card') || '';
          updateBinCheck();
        });
      });
      updateBinCheck();

      // 58 Wilayas Shipping Simulator
      const wilayaSelect = document.getElementById('wilayaSelect');
      const formWilayaSelect = document.getElementById('formWilayaSelect');
      const orderAmountInput = document.getElementById('orderAmountInput');
      const wilayaSummary = document.getElementById('wilayaSummary');
      WILAYAS.forEach(function(w) {
        const opt1 = document.createElement('option');
        opt1.value = w.code;
        opt1.textContent = w.code + ' — ' + w.name + ' (' + w.region + ')';
        if (w.code === '16') opt1.selected = true;
        wilayaSelect.appendChild(opt1);

        const opt2 = opt1.cloneNode(true);
        if (w.code === '16') opt2.selected = true;
        formWilayaSelect.appendChild(opt2);
      });
      function updateWilayaEstimate() {
        const w = WILAYAS.find(function(item) { return item.code === wilayaSelect.value; }) || WILAYAS[0];
        const base = Math.max(500, Math.round(Number(orderAmountInput.value) || 0));
        const total = base + w.fee;
        wilayaSummary.innerHTML =
          '<div>Zone : <strong>' + w.name + ' (' + w.region + ')</strong></div>' +
          '<div>Livraison estimée : <span class="mono">' + w.fee.toLocaleString('fr-FR') + ' DZD</span></div>' +
          '<div>Total TTC estimé : <strong class="status-ok mono">' + total.toLocaleString('fr-FR') + ' DZD</strong></div>';
      }
      wilayaSelect.addEventListener('change', updateWilayaEstimate);
      orderAmountInput.addEventListener('input', updateWilayaEstimate);
      updateWilayaEstimate();

      // Deployment Spec Form Validation
      const deployForm = document.getElementById('deployForm');
      const deployFeedback = document.getElementById('deployFeedback');
      deployForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const org = (document.getElementById('orgInput').value || '').trim();
        const rawPhone = (document.getElementById('phoneInput').value || '').replace(/\\D+/g, '');
        const edition = document.getElementById('editionSelect').value;
        const wCode = formWilayaSelect.value;
        const phoneOk = /^(0[567]\\d{8}|213[567]\\d{8})$/.test(rawPhone);
        deployFeedback.style.display = 'block';
        if (org.length < 2) {
          deployFeedback.innerHTML = '<span class="status-err">Veuillez saisir le nom de votre organisation (min. 2 caractères).</span>';
          return;
        }
        if (!phoneOk) {
          deployFeedback.innerHTML = '<span class="status-err">Numéro mobile DZ invalide (format 05/06/07 XX XX XX XX ou +213...).</span>';
          return;
        }
        const normalizedPhone = rawPhone.startsWith('213') ? '+' + rawPhone : '+213 ' + rawPhone.slice(1);
        const wObj = WILAYAS.find(function(item) { return item.code === wCode; }) || WILAYAS[0];
        deployFeedback.innerHTML =
          '<div class="status-ok"><strong>Fiche technique générée localement</strong></div>' +
          '<div>Organisation : ' + org.replace(/</g, '&lt;') + ' · Mobile : ' + normalizedPhone + '</div>' +
          '<div>Wilaya : ' + wObj.code + ' ' + wObj.name + ' · Édition : ' + edition + '</div>';
      });
    })();
  </script>
</body>
</html>`;
}
