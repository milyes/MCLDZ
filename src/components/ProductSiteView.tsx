import React, { useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Globe,
  Monitor,
  Smartphone,
} from 'lucide-react';
import type { NetsecureProLicense } from '../mcldz/license';
import { buildProductWebsiteHtml } from '../mcldz/productLanding';
import type { McldzRealSettings } from '../mcldz/settings';

interface ProductSiteViewProps {
  settings: McldzRealSettings;
  license: NetsecureProLicense;
  onExportBin: (html: string) => void;
}

export function ProductSiteView({
  settings,
  license,
  onExportBin,
}: ProductSiteViewProps) {
  const [brandTitle, setBrandTitle] = useState(settings.core.productName || 'MCL_MILYES');
  const [tagline, setTagline] = useState(
    'Suite logicielle algérienne pour générer, sécuriser et déployer des applications web autonomes sans dépendance Cloud.',
  );
  const [accentHex, setAccentHex] = useState('#E95420');
  const [viewMode, setViewMode] = useState<'preview' | 'source'>('preview');
  const [viewportWidth, setViewportWidth] = useState<'desktop' | 'mobile'>('desktop');
  const [copied, setCopied] = useState(false);

  const generatedHtml = useMemo(
    () =>
      buildProductWebsiteHtml({
        brandTitle,
        tagline,
        accentHex,
        settings,
        license,
      }),
    [brandTitle, tagline, accentHex, settings, license],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadIndexHtml = () => {
    const blob = new Blob([generatedHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-[#E95420]" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                Page Produit Professionnelle — index.html
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Générateur HTML5 autonome haute précision · Licence {license.edition} ·{' '}
              <span className="font-mono tabular-nums">
                {generatedHtml.length.toLocaleString('fr-FR')} octets
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/product/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Ouvrir /product/index.html</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? 'HTML copié' : 'Copier HTML'}</span>
            </button>

            <button
              type="button"
              onClick={() => onExportBin(generatedHtml)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exporter .BIN</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadIndexHtml}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E95420] hover:bg-[#d24717] text-white text-xs font-semibold cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Télécharger index.html</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="md:col-span-3">
            <label
              htmlFor="ps-brand"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Titre produit (Header)
            </label>
            <input
              id="ps-brand"
              type="text"
              value={brandTitle}
              onChange={(e) => setBrandTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
            />
          </div>

          <div className="md:col-span-7">
            <label
              htmlFor="ps-tagline"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Proposition de valeur technique (Hero)
            </label>
            <input
              id="ps-tagline"
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="ps-accent"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Accent (Hex)
            </label>
            <input
              id="ps-accent"
              type="text"
              value={accentHex}
              onChange={(e) => setAccentHex(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/70">
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                viewMode === 'preview'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Aperçu Live</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('source')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                viewMode === 'source'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Source HTML5</span>
            </button>
          </div>

          {viewMode === 'preview' && (
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => setViewportWidth('desktop')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  viewportWidth === 'desktop'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewportWidth('mobile')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  viewportWidth === 'mobile'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile 390px</span>
              </button>
            </div>
          )}
        </div>

        {viewMode === 'preview' ? (
          <div className="bg-slate-950 p-3 flex justify-center">
            <iframe
              title="Aperçu Site Produit index.html"
              srcDoc={generatedHtml}
              sandbox="allow-scripts"
              style={{
                width: viewportWidth === 'mobile' ? '390px' : '100%',
              }}
              className="h-[700px] border border-slate-800 rounded-lg bg-[#090d16] transition-all"
            />
          </div>
        ) : (
          <pre className="p-4 bg-slate-950 text-slate-200 font-mono text-xs leading-relaxed overflow-auto max-h-[700px] whitespace-pre-wrap">
            {generatedHtml}
          </pre>
        )}
      </section>
    </div>
  );
}
