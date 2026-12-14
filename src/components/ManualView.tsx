import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Keyboard,
  Lightbulb,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  buildManualVun27Markdown,
  filterManualStepsAndFaq,
  MANUAL_VUN27_ASSET_PATH,
  MANUAL_VUN27_META,
  MANUAL_VUN27_SHORTCUTS,
  MANUAL_VUN27_STEPS,
  type ManualTargetAction,
} from '../mcldz/manualVun27';
import type { NavSection } from './LayoutShell';

interface ManualViewProps {
  onNavigate: (section: NavSection) => void;
  onOpenSubscriptionRedeem: () => void;
}

const PROGRESS_STORAGE_KEY = 'mcldz-manual-vun27-progress';

export function ManualView({ onNavigate, onOpenSubscriptionRedeem }: ManualViewProps) {
  const [viewMode, setViewMode] = useState<'interactive' | 'markdown'>('interactive');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStepId, setActiveStepId] = useState<string>(MANUAL_VUN27_STEPS[0].id);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({ 'faq-1': true });
  const [copied, setCopied] = useState(false);
  const [markdownSource, setMarkdownSource] = useState<string>(() => buildManualVun27Markdown());
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    let active = true;
    fetch(MANUAL_VUN27_ASSET_PATH)
      .then((res) => (res.ok ? res.text() : null))
      .then((text) => {
        if (active && text && text.trim().length > 100) {
          setMarkdownSource(text);
        }
      })
      .catch(() => {
        // Fallback markdown already loaded cleanly
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedSteps));
    } catch {
      // Ignore storage quota issues
    }
  }, [completedSteps]);

  const { steps: filteredSteps, faq: filteredFaq } = useMemo(
    () => filterManualStepsAndFaq(searchQuery),
    [searchQuery],
  );

  const completedCount = useMemo(
    () => MANUAL_VUN27_STEPS.filter((s) => completedSteps[s.id]).length,
    [completedSteps],
  );

  const toggleCompleted = (stepId: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  const resetProgress = () => {
    setCompletedSteps({});
  };

  const handleActionNavigate = (action: ManualTargetAction) => {
    if (action === 'subscription') {
      onOpenSubscriptionRedeem();
      return;
    }
    onNavigate(action);
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownSource);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const scrollToStep = (stepId: string) => {
    setActiveStepId(stepId);
    const el = document.getElementById(`manual-${stepId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner & Doctrine IA22 */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-[#E95420] shrink-0" />
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
                {MANUAL_VUN27_META.title}
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {MANUAL_VUN27_META.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>{MANUAL_VUN27_META.version}</span>
              <span aria-hidden="true">·</span>
              <span>Signature : {MANUAL_VUN27_META.signature}</span>
              <span aria-hidden="true">·</span>
              <span>ORCID : {MANUAL_VUN27_META.orcid}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Auteur : <span className="font-medium text-slate-700 dark:text-slate-200">{MANUAL_VUN27_META.author}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  viewMode === 'interactive'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Guide Interactif</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('markdown')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  viewMode === 'markdown'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>Source .MD</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? 'Copié' : 'Copier .MD'}</span>
            </button>

            <a
              href={MANUAL_VUN27_ASSET_PATH}
              download="MANUEL-UTILISATEUR-FORGE-STUDIO-DZ-Vun27.md"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E95420] hover:bg-[#d24717] text-white text-xs font-semibold transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Télécharger .MD</span>
            </a>

            <a
              href={MANUAL_VUN27_META.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <span>Lien GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 flex items-start gap-2.5 text-xs text-emerald-800 dark:text-emerald-200">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <span>{MANUAL_VUN27_META.doctrine}</span>
        </div>

        {/* Search & Local Progress */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Rechercher dans le manuel vun27"
              placeholder="Rechercher une étape, CIB, AI23N, .PKG, wilaya..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
            />
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              Progression locale :{' '}
              <strong className="text-[#E95420]">{completedCount}/8</strong> étapes
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Réinitialiser</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {viewMode === 'markdown' ? (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                Document Markdown Officiel · {MANUAL_VUN27_ASSET_PATH}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {markdownSource.length.toLocaleString('fr-FR')} caractères ·{' '}
                {markdownSource.split('\n').length} lignes
              </p>
            </div>
          </div>
          <pre className="p-4 rounded-lg bg-slate-950 text-slate-200 font-mono text-xs leading-relaxed overflow-auto max-h-[680px] whitespace-pre-wrap">
            {markdownSource}
          </pre>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sommaire des 8 étapes */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3 lg:sticky lg:top-20">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                Sommaire des 8 Étapes
              </h3>
              <span className="font-mono text-xs text-slate-400">vun27</span>
            </div>

            <div className="space-y-1">
              {MANUAL_VUN27_STEPS.map((step) => {
                const isDone = Boolean(completedSteps[step.id]);
                const isSelected = activeStepId === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => scrollToStep(step.id)}
                    className={`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#E95420]/10 text-[#E95420] dark:bg-[#E95420]/15 dark:text-[#FF9C78]'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span
                      className={`font-mono font-bold tabular-nums shrink-0 mt-0.5 ${
                        isDone ? 'text-emerald-500' : ''
                      }`}
                    >
                      {isDone ? '✓' : `0${step.stepNumber}`}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium leading-snug">{step.title}</span>
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {step.sectionLabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Steps + Shortcuts + FAQ */}
          <div className="lg:col-span-8 space-y-5">
            {filteredSteps.length === 0 && filteredFaq.length === 0 && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                Aucun résultat dans le manuel pour « {searchQuery} ».
              </div>
            )}

            {filteredSteps.map((step) => {
              const isDone = Boolean(completedSteps[step.id]);
              return (
                <article
                  key={step.id}
                  id={`manual-${step.id}`}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4 scroll-mt-20"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-[#E95420]">
                          ÉTAPE 0{step.stepNumber}
                        </span>
                        <span aria-hidden="true" className="text-slate-400">·</span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {step.sectionLabel}
                        </span>
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <strong>Objectif :</strong> {step.objective}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleCompleted(step.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                          isDone
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{isDone ? 'Terminée' : 'Marquer lue'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleActionNavigate(step.targetAction)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E95420] hover:bg-[#d24717] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <span>{step.targetButtonLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {step.securityWarning && (
                    <div className="p-3.5 rounded-lg border border-amber-500/40 bg-amber-500/10 space-y-1 text-xs text-amber-900 dark:text-amber-200">
                      <div className="flex items-center gap-2 font-semibold">
                        <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                        <span>{step.securityWarning[0]}</span>
                      </div>
                      {step.securityWarning.slice(1).map((line, i) => (
                        <p key={i} className="pl-6">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}

                  <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-200 list-decimal pl-5">
                    {step.instructions.map((instr, i) => (
                      <li key={i} className="leading-relaxed">
                        {instr}
                      </li>
                    ))}
                  </ol>

                  {step.subItems && step.subItems.length > 0 && (
                    <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {step.subItems.map((sub, i) => (
                        <div key={i} className="font-mono leading-relaxed">
                          {sub}
                        </div>
                      ))}
                    </div>
                  )}

                  {step.tips.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {step.tips.map((tip, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/70 px-3 py-2 rounded-lg border border-slate-200/80 dark:border-slate-800/80"
                        >
                          <Lightbulb className="h-3.5 w-3.5 text-[#E95420] shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}

            {/* Keyboard Shortcuts */}
            {!searchQuery.trim() && (
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Keyboard className="h-4 w-4 text-[#E95420]" />
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    Raccourcis Clavier & Commandes Rapides
                  </h3>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {MANUAL_VUN27_SHORTCUTS.map((sc) => (
                    <div
                      key={sc.keys}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <kbd className="inline-block px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 font-mono font-semibold text-slate-800 dark:text-slate-200 w-fit">
                        {sc.keys}
                      </kbd>
                      <span className="text-slate-600 dark:text-slate-300 sm:text-right">
                        {sc.description}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* FAQ */}
            {filteredFaq.length > 0 && (
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-3">
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  Foire Aux Questions (FAQ)
                </h3>
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredFaq.map((item) => {
                    const isOpen = Boolean(openFaqIds[item.id]) || Boolean(searchQuery.trim());
                    return (
                      <div key={item.id} className="py-3">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaqIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                          }
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-3 text-left text-sm font-medium text-slate-900 dark:text-slate-100 cursor-pointer"
                        >
                          <span>{item.question}</span>
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4 text-slate-400 shrink-0" />
                          ) : (
                            <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {item.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Sovereignty Footer */}
            <footer className="bg-slate-950 text-slate-200 border border-slate-800 rounded-xl p-5 space-y-1.5 text-xs font-mono">
              <div className="font-semibold text-white">{MANUAL_VUN27_META.footerTitle}</div>
              <div className="text-emerald-400">{MANUAL_VUN27_META.footerTagline}</div>
              <div className="text-slate-400">
                Signature : {MANUAL_VUN27_META.signature} | ORCID : {MANUAL_VUN27_META.orcid}
              </div>
              <div className="text-slate-400">{MANUAL_VUN27_META.footerVersionIp}</div>
              <div className="text-slate-300 pt-1">
                AuditChain : {MANUAL_VUN27_META.auditChain}
              </div>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
