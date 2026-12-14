import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCheck2,
  KeyRound,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  NETSECUREPRO_LICENSE_KEYS,
  renderLicenseCertificateText,
  verifyLicenseIntegrity,
  type NetsecureProLicense,
} from '../mcldz/license';

interface LicenseViewProps {
  license: NetsecureProLicense;
  onActivateLicense: (payload: {
    licenseKey: string;
    holderName: string;
    holderEmail: string;
  }) => Promise<string>;
}

export function LicenseView({ license, onActivateLicense }: LicenseViewProps) {
  const [licenseKey, setLicenseKey] = useState('NSP-AI23N-PRO-2026');
  const [holderName, setHolderName] = useState(license.holderName);
  const [holderEmail, setHolderEmail] = useState(license.holderEmail);
  const [isActivating, setIsActivating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedCert, setCopiedCert] = useState(false);

  const integrity = useMemo(() => verifyLicenseIntegrity(license), [license]);
  const certificateText = useMemo(() => renderLicenseCertificateText(license), [license]);

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsActivating(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const msg = await onActivateLicense({
        licenseKey,
        holderName,
        holderEmail,
      });
      setStatusMessage(msg);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Échec d’activation de la licence.');
    } finally {
      setIsActivating(false);
    }
  };

  const handleCopyCertificate = async () => {
    try {
      await navigator.clipboard.writeText(certificateText);
      setCopiedCert(true);
      setTimeout(() => setCopiedCert(false), 1800);
    } catch {
      setCopiedCert(false);
    }
  };

  const handleDownloadCertificate = () => {
    const blob = new Blob([certificateText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CERTIFICAT-NETSECUREPRO-AI23N-${license.licenseId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Status Banner */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#E95420]" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Licence {license.organization} — Innovation {license.runtimeTag}
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {license.localSovereigntyRule}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono tabular-nums">
            <span className="text-slate-500 dark:text-slate-400">ID : </span>
            <span className="text-slate-900 dark:text-slate-100 font-semibold">
              {license.licenseId}
            </span>
          </div>
          <div
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              integrity.valid
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'
            }`}
          >
            {integrity.valid
              ? `${license.status} · ${integrity.remainingDays}j restants`
              : integrity.reason}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: License Metadata & Key Activation */}
        <div className="xl:col-span-6 space-y-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-[#E95420]" />
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                01. Fiche d’authenticité & Empreinte AI23N
              </h3>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                <dt className="text-slate-500 dark:text-slate-400">Édition active</dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {license.edition}
                </dd>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                <dt className="text-slate-500 dark:text-slate-400">Clé enregistrée</dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {license.licenseKeyMasked}
                </dd>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                <dt className="text-slate-500 dark:text-slate-400">Titulaire</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5 truncate">
                  {license.holderName}
                </dd>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                <dt className="text-slate-500 dark:text-slate-400">Expiration</dt>
                <dd className="font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                  {new Date(license.expiresAt).toLocaleDateString('fr-FR')}
                </dd>
              </div>
            </dl>

            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 text-xs">
              <div className="text-slate-500 dark:text-slate-400 mb-1">
                Empreinte cryptographique ({license.checksumAlgo})
              </div>
              <div className="font-mono text-[11px] text-slate-800 dark:text-slate-200 break-all">
                {license.fingerprint}
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-[#E95420]" />
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                02. Activer ou renouveler une clé NETSECUREPRO AI23N
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {NETSECUREPRO_LICENSE_KEYS.map((preset) => (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => setLicenseKey(preset.key)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                    licenseKey === preset.key
                      ? 'bg-[#E95420]/10 border-[#E95420] text-[#E95420] font-semibold'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {preset.key}
                </button>
              ))}
            </div>

            <form onSubmit={handleActivate} className="space-y-3">
              <div>
                <label
                  htmlFor="lic-key-input"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                >
                  Clé de licence NETSECUREPRO IA
                </label>
                <input
                  id="lic-key-input"
                  type="text"
                  value={licenseKey}
                  onChange={(e) => setLicenseKey(e.target.value)}
                  placeholder="NSP-AI23N-PRO-2026"
                  className="w-full px-3 py-2 text-sm font-mono uppercase rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="lic-holder-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                  >
                    Nom du titulaire
                  </label>
                  <input
                    id="lic-holder-name"
                    type="text"
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lic-holder-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                  >
                    Email de livraison
                  </label>
                  <input
                    id="lic-holder-email"
                    type="email"
                    value={holderEmail}
                    onChange={(e) => setHolderEmail(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#E95420]"
                  />
                </div>
              </div>

              {statusMessage && (
                <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isActivating}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#E95420] hover:bg-[#d24717] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{isActivating ? 'Activation...' : 'Activer la licence NETSECUREPRO'}</span>
              </button>
            </form>
          </section>
        </div>

        {/* Right: Rights, Restrictions & Certificate */}
        <div className="xl:col-span-6 space-y-6">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-[#E95420]" />
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                03. Droits accordés & Clauses de sécurité AI23N
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="font-semibold text-emerald-600 dark:text-emerald-400 mb-1.5">
                  Droits inclus dans la licence
                </div>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc pl-4">
                  {license.rights.map((right) => (
                    <li key={right}>{right}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="font-semibold text-amber-600 dark:text-amber-400 mb-1.5">
                  Garanties & Restrictions
                </div>
                <ul className="space-y-1.5 text-slate-600 dark:text-slate-400 list-disc pl-4">
                  {license.restrictions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                04. Certificat officiel (CERTIFICAT-NETSECUREPRO-AI23N.txt)
              </h3>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCertificate}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {copiedCert ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedCert ? 'Copié' : 'Copier'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCertificate}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E95420] hover:bg-[#d24717] text-white text-xs font-semibold cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Télécharger CERTIFICAT.txt</span>
                </button>
              </div>
            </div>

            <pre className="p-4 rounded-lg bg-slate-950 text-slate-200 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-[320px]">
              {certificateText}
            </pre>
          </section>
        </div>
      </div>
    </div>
  );
}
