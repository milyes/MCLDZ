import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Cpu,
  CreditCard,
  Download,
  Hammer,
  Layers,
  MessageSquare,
  RotateCcw,
  Save,
  Sliders,
} from 'lucide-react';
import { MCLDZ_CONFIG, type BusinessCategory } from '../mcldz/config';
import type { LogoShape } from '../mcldz/logo';
import {
  normalizeRealSettings,
  parsePrefixList,
  type McldzRealSettings,
  type PreferredEngine,
} from '../mcldz/settings';
import { WILAYAS_58 } from '../mcldz/wilayas';

interface SettingsViewProps {
  settings: McldzRealSettings;
  geminiConfigured: boolean;
  leadsCount: number;
  logsCount: number;
  buildsCount: number;
  subscriptionPlanName: string;
  subscriptionDays: number;
  smsBalance: number;
  onSaveSettings: (next: McldzRealSettings) => Promise<void>;
  onResetSettings: () => Promise<void>;
  onApplyDefaultsToForge: (settings: McldzRealSettings) => void;
}

export function SettingsView({
  settings,
  geminiConfigured,
  leadsCount,
  logsCount,
  buildsCount,
  subscriptionPlanName,
  subscriptionDays,
  smsBalance,
  onSaveSettings,
  onResetSettings,
  onApplyDefaultsToForge,
}: SettingsViewProps) {
  const [draft, setDraft] = useState<McldzRealSettings>(settings);
  const [cibPrefixText, setCibPrefixText] = useState(settings.payments.cibPrefixes.join(', '));
  const [edahabiaPrefixText, setEdahabiaPrefixText] = useState(
    settings.payments.edahabiaPrefixes.join(', '),
  );
  const [isSaving, setIsSaving] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setDraft(settings);
    setCibPrefixText(settings.payments.cibPrefixes.join(', '));
    setEdahabiaPrefixText(settings.payments.edahabiaPrefixes.join(', '));
  }, [settings]);

  const isDirty = useMemo(() => {
    return (
      JSON.stringify({
        ...draft,
        payments: {
          ...draft.payments,
          cibPrefixes: parsePrefixList(cibPrefixText, draft.payments.cibPrefixes),
          edahabiaPrefixes: parsePrefixList(edahabiaPrefixText, draft.payments.edahabiaPrefixes),
        },
      }) !== JSON.stringify(settings)
    );
  }, [draft, cibPrefixText, edahabiaPrefixText, settings]);

  const buildNormalizedDraft = (): McldzRealSettings => {
    return normalizeRealSettings(
      {
        ...draft,
        payments: {
          ...draft.payments,
          cibPrefixes: parsePrefixList(cibPrefixText, draft.payments.cibPrefixes),
          edahabiaPrefixes: parsePrefixList(edahabiaPrefixText, draft.payments.edahabiaPrefixes),
        },
      },
      settings,
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    setErrorMsg(null);
    setStatusNotice(null);
    try {
      const normalized = buildNormalizedDraft();
      await onSaveSettings(normalized);
      setStatusNotice(
        `Paramètres réels enregistrés dans data/settings.json (${new Date().toLocaleTimeString('fr-FR')}).`,
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    setIsResetting(true);
    setErrorMsg(null);
    setStatusNotice(null);
    try {
      await onResetSettings();
      setStatusNotice('Paramètres réels réinitialisés aux valeurs d’usine MCL_MILYES.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur lors de la réinitialisation.');
    } finally {
      setIsResetting(false);
    }
  };

  const handleExportJson = () => {
    const payload = buildNormalizedDraft();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mcldz-settings.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusNotice('Configuration réelle exportée vers mcldz-settings.json.');
  };

  const updateCategoryField = <K extends keyof McldzRealSettings['categories'][BusinessCategory]>(
    cat: BusinessCategory,
    field: K,
    value: McldzRealSettings['categories'][BusinessCategory][K],
  ) => {
    setDraft((prev) => ({
      ...prev,
      categories: {
        ...prev.categories,
        [cat]: {
          ...prev.categories[cat],
          [field]: value,
        },
      },
    }));
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[#E95420]" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Paramètres Réels — MCL_MILYES Forge Studio DZ
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isDirty
              ? 'Modifications en attente de sauvegarde serveur (data/settings.json).'
              : `Synchronisé avec data/settings.json · Dernière mise à jour : ${new Date(settings.updatedAt).toLocaleString('fr-FR')}`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onApplyDefaultsToForge(buildNormalizedDraft())}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
          >
            <Hammer className="h-3.5 w-3.5 text-[#E95420]" />
            <span>Appliquer à la Forge</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Exporter JSON</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={isResetting}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-60 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{isResetting ? 'Réinitialisation...' : 'Réinitialiser usine'}</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E95420] hover:bg-[#d24717] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{isSaving ? 'Sauvegarde...' : 'Enregistrer les paramètres'}</span>
          </button>
        </div>
      </section>

      {statusNotice && (
        <div className="px-4 py-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
          <Check className="h-4 w-4 shrink-0" />
          <span>{statusNotice}</span>
        </div>
      )}

      {errorMsg && (
        <div className="px-4 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* 01. Noyau Système & Runtime */}
        <section className="xl:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[#E95420]" />
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                01. Noyau Système & Runtime mcldz
              </h3>
            </div>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {geminiConfigured ? 'Gemini IA actif' : 'Mode Local uniquement'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="set-product-name"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Nom du produit
              </label>
              <input
                id="set-product-name"
                type="text"
                value={draft.core.productName}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, core: { ...p.core, productName: e.target.value } }))
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-certification"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Code certification
              </label>
              <input
                id="set-certification"
                type="text"
                value={draft.core.certification}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, core: { ...p.core, certification: e.target.value } }))
                }
                className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-runtime-tag"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Tag Runtime AI23N
              </label>
              <input
                id="set-runtime-tag"
                type="text"
                value={draft.core.runtimeTag}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, core: { ...p.core, runtimeTag: e.target.value } }))
                }
                className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-version"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Version noyau
              </label>
              <input
                id="set-version"
                type="text"
                value={draft.core.version}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, core: { ...p.core, version: e.target.value } }))
                }
                className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
              <div className="text-slate-500 dark:text-slate-400">Leads stockés</div>
              <div className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                {leadsCount}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
              <div className="text-slate-500 dark:text-slate-400">Journaux</div>
              <div className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                {logsCount}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
              <div className="text-slate-500 dark:text-slate-400">Builds disque</div>
              <div className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                {buildsCount}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
              <div className="text-slate-500 dark:text-slate-400">Port & Devise</div>
              <div className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                :{draft.core.defaultPort} · {draft.core.currency}
              </div>
            </div>
          </div>
        </section>

        {/* 02. Paramètres Forge & Génération */}
        <section className="xl:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Hammer className="h-4 w-4 text-[#E95420]" />
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              02. Paramètres Forge & Génération HTML5
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="set-default-brand"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Marque par défaut
              </label>
              <input
                id="set-default-brand"
                type="text"
                value={draft.forge.defaultBrandName}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    forge: { ...p.forge, defaultBrandName: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-default-wilaya"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Wilaya par défaut (58 Wilayas)
              </label>
              <select
                id="set-default-wilaya"
                value={draft.forge.defaultWilaya}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    forge: { ...p.forge, defaultWilaya: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              >
                <option value="Alger · 58 Wilayas">Alger · 58 Wilayas (National)</option>
                {WILAYAS_58.map((w) => (
                  <option key={w.code} value={w.name}>
                    {w.code} — {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="set-default-shape"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Emblème SVG par défaut
              </label>
              <select
                id="set-default-shape"
                value={draft.forge.defaultLogoShape}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    forge: { ...p.forge, defaultLogoShape: e.target.value as LogoShape },
                  }))
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              >
                <option value="hex-forge">Hexagone</option>
                <option value="crescent-spark">Croissant</option>
                <option value="orbit-grid">Orbite</option>
                <option value="monogram-shield">Bouclier</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="set-preferred-engine"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Moteur de génération préféré
              </label>
              <select
                id="set-preferred-engine"
                value={draft.forge.preferredEngine}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    forge: { ...p.forge, preferredEngine: e.target.value as PreferredEngine },
                  }))
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              >
                <option value="auto">Automatique (Gemini si clé active)</option>
                <option value="gemini">IA Gemini (gemini-4-hydrogen)</option>
                <option value="local">Modèle Local déterministe</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="set-footer-sig"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Signature pied de page HTML5 généré
            </label>
            <input
              id="set-footer-sig"
              type="text"
              value={draft.forge.footerSignature}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  forge: { ...p.forge, footerSignature: e.target.value },
                }))
              }
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.forge.defaultIncludeCib}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    forge: { ...p.forge, defaultIncludeCib: e.target.checked },
                  }))
                }
                className="rounded border-slate-300 dark:border-slate-700 accent-[#E95420]"
              />
              <span>Widget CIB par défaut</span>
            </label>

            <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.forge.autoPersistAiBuilds}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    forge: { ...p.forge, autoPersistAiBuilds: e.target.checked },
                  }))
                }
                className="rounded border-slate-300 dark:border-slate-700 accent-[#E95420]"
              />
              <span>Auto-sauvegarde builds IA</span>
            </label>

            <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.forge.promptEndpointEnabled}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    forge: { ...p.forge, promptEndpointEnabled: e.target.checked },
                  }))
                }
                className="rounded border-slate-300 dark:border-slate-700 accent-[#E95420]"
              />
              <span>Route /prompt active</span>
            </label>
          </div>
        </section>

        {/* 03. Passerelle Paiements DZ */}
        <section className="xl:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-[#E95420]" />
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              03. Passerelle CIB · Edahabia · SMS Crédit DZ
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label
                htmlFor="set-min-dzd"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Min (DZD)
              </label>
              <input
                id="set-min-dzd"
                type="number"
                min={50}
                max={50000}
                value={draft.payments.minAmountDzd}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    payments: { ...p.payments, minAmountDzd: Number(e.target.value) },
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-max-dzd"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Max (DZD)
              </label>
              <input
                id="set-max-dzd"
                type="number"
                min={1000}
                max={10000000}
                value={draft.payments.maxAmountDzd}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    payments: { ...p.payments, maxAmountDzd: Number(e.target.value) },
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-sms-max-dzd"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Plafond SMS (DZD)
              </label>
              <input
                id="set-sms-max-dzd"
                type="number"
                min={500}
                max={200000}
                value={draft.payments.smsMaxAmountDzd}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    payments: { ...p.payments, smsMaxAmountDzd: Number(e.target.value) },
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-sms-fee"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Frais SMS (%)
              </label>
              <input
                id="set-sms-fee"
                type="number"
                min={0}
                max={15}
                value={draft.payments.smsFeeRatePercent}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    payments: { ...p.payments, smsFeeRatePercent: Number(e.target.value) },
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="set-cib-prefixes"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Préfixes BIN CIB (séparés par virgule)
              </label>
              <input
                id="set-cib-prefixes"
                type="text"
                value={cibPrefixText}
                onChange={(e) => setCibPrefixText(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-edahabia-prefixes"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Préfixes BIN Edahabia (Algérie Poste)
              </label>
              <input
                id="set-edahabia-prefixes"
                type="text"
                value={edahabiaPrefixText}
                onChange={(e) => setEdahabiaPrefixText(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="set-sc-mobilis"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Shortcode Mobilis (06)
              </label>
              <input
                id="set-sc-mobilis"
                type="text"
                value={draft.payments.shortCodes.Mobilis}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    payments: {
                      ...p.payments,
                      shortCodes: { ...p.payments.shortCodes, Mobilis: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-sc-djezzy"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Shortcode Djezzy (07)
              </label>
              <input
                id="set-sc-djezzy"
                type="text"
                value={draft.payments.shortCodes.Djezzy}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    payments: {
                      ...p.payments,
                      shortCodes: { ...p.payments.shortCodes, Djezzy: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-sc-ooredoo"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Shortcode Ooredoo (05)
              </label>
              <input
                id="set-sc-ooredoo"
                type="text"
                value={draft.payments.shortCodes.Ooredoo}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    payments: {
                      ...p.payments,
                      shortCodes: { ...p.payments.shortCodes, Ooredoo: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={draft.payments.luhnStrict}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  payments: { ...p.payments, luhnStrict: e.target.checked },
                }))
              }
              className="rounded border-slate-300 dark:border-slate-700 accent-[#E95420]"
            />
            <span>Validation mathématique stricte Luhn sur les cartes 16 chiffres</span>
          </label>
        </section>

        {/* 04. Abonnement Forge & Notifications SMS */}
        <section className="xl:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-[#E95420]" />
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                04. Abonnement Forge & Passerelle SMS Leads
              </h3>
            </div>
            <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 tabular-nums">
              {subscriptionPlanName} · {subscriptionDays}j · {smsBalance} SMS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="set-sub-name"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Titulaire de l’abonnement
              </label>
              <input
                id="set-sub-name"
                type="text"
                value={draft.subscriptionSms.subscriberName}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    subscriptionSms: { ...p.subscriptionSms, subscriberName: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-sub-email"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Email abonné
              </label>
              <input
                id="set-sub-email"
                type="email"
                value={draft.subscriptionSms.subscriberEmail}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    subscriptionSms: { ...p.subscriptionSms, subscriberEmail: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-sms-sender"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Expéditeur SMS (Sender ID, max 11 car.)
              </label>
              <input
                id="set-sms-sender"
                type="text"
                maxLength={11}
                value={draft.subscriptionSms.smsSenderId}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    subscriptionSms: { ...p.subscriptionSms, smsSenderId: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono uppercase rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>

            <div>
              <label
                htmlFor="set-sms-cost"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Coût en crédits SMS par lead
              </label>
              <input
                id="set-sms-cost"
                type="number"
                min={1}
                max={10}
                value={draft.subscriptionSms.smsCostPerLead}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    subscriptionSms: {
                      ...p.subscriptionSms,
                      smsCostPerLead: Number(e.target.value),
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={draft.subscriptionSms.autoNotifyOnLead}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  subscriptionSms: { ...p.subscriptionSms, autoNotifyOnLead: e.target.checked },
                }))
              }
              className="rounded border-slate-300 dark:border-slate-700 accent-[#E95420]"
            />
            <span>Envoyer automatiquement un SMS de confirmation à chaque nouveau lead</span>
          </label>
        </section>

        {/* 05. Profils Sectoriels Réels (5 catégories) */}
        <section className="xl:col-span-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#E95420]" />
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                05. Profils Sectoriels Réels (5 Catégories DZ)
              </h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Utilisés directement par la Forge et le générateur HTML5
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
            {MCLDZ_CONFIG.categories.map((cat) => {
              const profile = draft.categories[cat];
              return (
                <div
                  key={cat}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {cat}
                    </span>
                    <span
                      className="inline-block w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: profile.accentHex }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`cat-label-${cat}`}
                      className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                    >
                      Libellé affiché
                    </label>
                    <input
                      id={`cat-label-${cat}`}
                      type="text"
                      value={profile.label}
                      onChange={(e) => updateCategoryField(cat, 'label', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`cat-price-${cat}`}
                      className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                    >
                      Tarif par défaut (DZD)
                    </label>
                    <input
                      id={`cat-price-${cat}`}
                      type="number"
                      min={100}
                      max={2000000}
                      step={50}
                      value={profile.defaultPriceDzd}
                      onChange={(e) =>
                        updateCategoryField(cat, 'defaultPriceDzd', Number(e.target.value))
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`cat-cta-${cat}`}
                      className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                    >
                      Texte bouton CTA
                    </label>
                    <input
                      id={`cat-cta-${cat}`}
                      type="text"
                      value={profile.ctaText}
                      onChange={(e) => updateCategoryField(cat, 'ctaText', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label
                        htmlFor={`cat-accent-${cat}`}
                        className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                      >
                        Accent
                      </label>
                      <input
                        id={`cat-accent-${cat}`}
                        type="color"
                        value={profile.accentHex}
                        onChange={(e) => updateCategoryField(cat, 'accentHex', e.target.value)}
                        className="w-full h-8 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`cat-surface-${cat}`}
                        className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                      >
                        Surface
                      </label>
                      <input
                        id={`cat-surface-${cat}`}
                        type="color"
                        value={profile.surfaceHex}
                        onChange={(e) => updateCategoryField(cat, 'surfaceHex', e.target.value)}
                        className="w-full h-8 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
