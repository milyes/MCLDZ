import { DOCS_SECTIONS } from '../mcldz/docsData';
import { createDefaultNetsecureProLicense } from '../mcldz/license';
import { buildProductWebsiteHtml } from '../mcldz/productLanding';
import { assert, type TestSuiteDefinition } from './types';

export const productSiteSuite: TestSuiteDefinition = {
  id: 'product-site',
  fileName: 'tests/test_product_site.py',
  title: 'Site Produit Technique (index.html)',
  tests: [
    {
      id: 'prod-1',
      name: 'Génère un document HTML5 autonome complet avec Top Bar 3 zones et 58 Wilayas',
      run: () => {
        const html = buildProductWebsiteHtml();
        assert(html.startsWith('<!doctype html>'), 'En-tête DOCTYPE HTML5 requis.');
        assert(html.includes('topbar-inner'), 'Barre de navigation 3 zones requise.');
        assert(html.includes('58 Wilayas'), 'KPI 58 Wilayas attendu.');
        assert(html.includes('ZOUBIROU-IA-2025'), 'Signature officielle attendue.');
        assert(html.includes('0009-0007-7571-3178'), 'ORCID officiel attendu.');
        assert(html.includes('41 49 32 33 4E'), 'Spécification AI23N .BIN attendue.');
      },
    },
    {
      id: 'prod-2',
      name: 'Assainit les entrées contre les injections XSS et valide la couleur accent',
      run: () => {
        const lic = createDefaultNetsecureProLicense();
        const html = buildProductWebsiteHtml({
          brandTitle: 'Atlas<script>alert(1)</script> Pro',
          tagline: 'Desc <img src=x onerror=alert(1)> fiable',
          accentHex: 'invalid-color',
          license: lic,
        });
        assert(!html.includes('<script>alert(1)</script>'), 'Injection XSS interdite.');
        assert(!html.includes('onerror=alert(1)'), 'Attribut onerror interdit.');
        assert(html.includes('--accent: #E95420;'), 'Repli couleur accent par défaut requis.');
        assert(html.includes(lic.edition), 'Édition licence attendue.');
      },
    },
    {
      id: 'prod-3',
      name: 'Enregistrement dans DOCS_SECTIONS pour inspection & téléchargement direct',
      run: () => {
        const entry = DOCS_SECTIONS.find((d) => d.id === 'product-index-html');
        assert(Boolean(entry), 'Entrée product-index-html attendue dans DOCS_SECTIONS.');
        assert(entry!.kind === 'html', 'Type html requis.');
        assert(entry!.downloadName === 'index.html', 'Nom de téléchargement index.html requis.');
      },
    },
  ],
};
