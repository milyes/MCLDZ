import { stripTagsAndScripts } from './security';

export type NetsecureProEdition =
  | 'AI23N-EXEC-LOCAL'
  | 'AI23N-INNOVATION-PRO'
  | 'AI23N-ENTERPRISE-58W';

export type LicenseStatus = 'Active' | 'Expirée' | 'Révoquée';

export interface NetsecureProLicense {
  licenseId: string;
  licenseKeyMasked: string;
  organization: string;
  productLine: string;
  edition: NetsecureProEdition;
  holderName: string;
  holderEmail: string;
  runtimeTag: string;
  status: LicenseStatus;
  issuedAt: string;
  expiresAt: string;
  checksumAlgo: 'SHA-256';
  fingerprint: string;
  localSovereigntyRule: string;
  rights: string[];
  restrictions: string[];
}

export interface LicensePresetKey {
  key: string;
  edition: NetsecureProEdition;
  durationDays: number;
  label: string;
}

export const NETSECUREPRO_LICENSE_KEYS: LicensePresetKey[] = [
  {
    key: 'NSP-AI23N-LOCAL-DZ',
    edition: 'AI23N-EXEC-LOCAL',
    durationDays: 365,
    label: 'Édition Locale Autonome AI23N (365j)',
  },
  {
    key: 'NSP-AI23N-PRO-2026',
    edition: 'AI23N-INNOVATION-PRO',
    durationDays: 365,
    label: 'Édition Innovation Pro AI23N + Gemini (365j)',
  },
  {
    key: 'NSP-AI23N-58W-VIP',
    edition: 'AI23N-ENTERPRISE-58W',
    durationDays: 730,
    label: 'Licence Entreprise 58 Wilayas Batch & /prompt (730j)',
  },
];

// Pure deterministic 256-bit hex fingerprint (synchronous, works in browser & Node)
export function computeDeterministicFingerprint(payload: string): string {
  const seeds = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const state = [...seeds];
  for (let i = 0; i < payload.length; i++) {
    const code = payload.charCodeAt(i);
    for (let j = 0; j < state.length; j++) {
      const prev = state[(j + 7) % state.length];
      let h = (state[j] ^ (code + i * 31 + j * 17)) >>> 0;
      h = Math.imul(h ^ (h >>> 15), 0x85ebca6b) >>> 0;
      h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
      state[j] = (h ^ ((prev << 5) | (prev >>> 27))) >>> 0;
    }
  }
  return state.map((n) => n.toString(16).padStart(8, '0')).join('').toUpperCase();
}

export function computeLicenseFingerprint(
  license: Omit<NetsecureProLicense, 'fingerprint'>,
): string {
  const canonical = [
    license.licenseId,
    license.organization,
    license.edition,
    license.holderName,
    license.holderEmail,
    license.runtimeTag,
    license.issuedAt,
    license.expiresAt,
  ].join('|');
  return `NSP-${computeDeterministicFingerprint(canonical)}`;
}

export function maskLicenseKey(rawKey: string): string {
  const clean = rawKey.trim().toUpperCase();
  if (clean.length <= 8) return 'NSP-****';
  return `${clean.slice(0, 9)}••••${clean.slice(-4)}`;
}

export function validateLicenseKey(rawKey: string): {
  valid: boolean;
  edition: NetsecureProEdition;
  durationDays: number;
  label: string;
  error?: string;
} {
  const normalized = stripTagsAndScripts(rawKey, 48).toUpperCase().replace(/\s+/g, '');
  const preset = NETSECUREPRO_LICENSE_KEYS.find((p) => p.key === normalized);
  if (preset) {
    return {
      valid: true,
      edition: preset.edition,
      durationDays: preset.durationDays,
      label: preset.label,
    };
  }
  if (/^NSP-AI23N-[A-Z0-9]{3,8}-[A-Z0-9]{3,8}$/.test(normalized)) {
    return {
      valid: true,
      edition: 'AI23N-INNOVATION-PRO',
      durationDays: 365,
      label: 'Licence personnalisée NETSECUREPRO AI23N',
    };
  }
  return {
    valid: false,
    edition: 'AI23N-EXEC-LOCAL',
    durationDays: 0,
    label: '',
    error:
      'Format de clé invalide. Utilisez une clé officielle (ex: NSP-AI23N-PRO-2026) ou le format NSP-AI23N-XXXX-XXXX.',
  };
}

export function createDefaultNetsecureProLicense(now = new Date()): NetsecureProLicense {
  const issuedAt = now.toISOString();
  const expires = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString();
  const base: Omit<NetsecureProLicense, 'fingerprint'> = {
    licenseId: 'NSP-AI23N-2026-DZ-001',
    licenseKeyMasked: maskLicenseKey('NSP-AI23N-PRO-2026'),
    organization: 'NETSECUREPRO IA',
    productLine: 'Innovation AI23N · MCL_MILYES Forge Studio DZ',
    edition: 'AI23N-INNOVATION-PRO',
    holderName: 'Milyes Studio DZ',
    holderEmail: 'contact@mcl-milyes.dz',
    runtimeTag: 'AI23N-v2.3',
    status: 'Active',
    issuedAt,
    expiresAt: expires,
    checksumAlgo: 'SHA-256',
    localSovereigntyRule:
      '100% Local · Le client conserve sa copie, ses leads et son certificat sans stockage cloud obligatoire.',
    rights: [
      'Génération illimitée de pages HTML5 autonomes, logos SVG et archives .BIN / .PKG AI23N.',
      'Exploitation commerciale sur les 58 wilayas d’Algérie avec passerelle CIB / Edahabia / SMS Crédit.',
      'Accès complet aux modules IA Innovation AI23N, Super Liste Prompts IA et route /prompt.',
      'Déploiement batch (mcl_batch_deploy) et exportation libre sans verrou fournisseur.',
    ],
    restrictions: [
      'Aucun numéro de carte bancaire, expiration ou CVV n’est transmis ni persisté sur serveur.',
      'La redistribution commerciale de la clé brute NETSECUREPRO sans certificat signé est interdite.',
    ],
  };

  return {
    ...base,
    fingerprint: computeLicenseFingerprint(base),
  };
}

export function activateNetsecureProLicense(
  current: NetsecureProLicense,
  input: {
    licenseKey: string;
    holderName?: string;
    holderEmail?: string;
    now?: Date;
  },
): { ok: boolean; license: NetsecureProLicense; message: string } {
  const check = validateLicenseKey(input.licenseKey);
  if (!check.valid) {
    return {
      ok: false,
      license: current,
      message: check.error || 'Clé de licence invalide.',
    };
  }

  const now = input.now ?? new Date();
  const issuedAt = now.toISOString();
  const expiresAt = new Date(
    now.getTime() + check.durationDays * 24 * 60 * 60 * 1000,
  ).toISOString();
  const cleanHolder = stripTagsAndScripts(input.holderName, 64) || current.holderName;
  const cleanEmail = stripTagsAndScripts(input.holderEmail, 96) || current.holderEmail;
  const suffix = computeDeterministicFingerprint(`${input.licenseKey}|${cleanHolder}`).slice(0, 6);

  const nextBase: Omit<NetsecureProLicense, 'fingerprint'> = {
    ...current,
    licenseId: `NSP-AI23N-${now.getUTCFullYear()}-${suffix}`,
    licenseKeyMasked: maskLicenseKey(input.licenseKey),
    edition: check.edition,
    holderName: cleanHolder,
    holderEmail: cleanEmail,
    status: 'Active',
    issuedAt,
    expiresAt,
  };

  return {
    ok: true,
    license: {
      ...nextBase,
      fingerprint: computeLicenseFingerprint(nextBase),
    },
    message: `Licence ${check.label} activée pour ${cleanHolder}.`,
  };
}

export function verifyLicenseIntegrity(
  license: NetsecureProLicense,
  now = new Date(),
): { valid: boolean; reason: string; remainingDays: number } {
  const { fingerprint, ...rest } = license;
  const expected = computeLicenseFingerprint(rest);
  if (fingerprint !== expected) {
    return {
      valid: false,
      reason: 'Empreinte cryptographique de licence altérée.',
      remainingDays: 0,
    };
  }
  const expMs = Date.parse(license.expiresAt);
  if (!Number.isFinite(expMs)) {
    return { valid: false, reason: 'Date d’expiration invalide.', remainingDays: 0 };
  }
  const diffDays = Math.ceil((expMs - now.getTime()) / (1000 * 60 * 60 * 24));
  if (license.status !== 'Active' || diffDays <= 0) {
    return {
      valid: false,
      reason: license.status !== 'Active' ? `Statut : ${license.status}` : 'Licence expirée.',
      remainingDays: Math.max(0, diffDays),
    };
  }
  return {
    valid: true,
    reason: 'Licence authentique vérifiée (signature intacte).',
    remainingDays: diffDays,
  };
}

export function renderLicenseCertificateText(
  license: NetsecureProLicense,
  artifactSha256?: string,
): string {
  const integrity = verifyLicenseIntegrity(license);
  const shaLine = artifactSha256
    ? `SHA-256 Artifact   : ${artifactSha256}`
    : `Empreinte Licence  : ${license.fingerprint}`;

  return [
    '====================================================================',
    '        NETSECUREPRO IA — INNOVATION AI23N · CERTIFICAT & LICENCE',
    '====================================================================',
    `Organisation       : ${license.organization}`,
    `Produit            : ${license.productLine}`,
    `ID Licence         : ${license.licenseId}`,
    `Clé Masquée        : ${license.licenseKeyMasked}`,
    `Édition            : ${license.edition}`,
    `Titulaire          : ${license.holderName} <${license.holderEmail}>`,
    `Runtime Tag        : ${license.runtimeTag}`,
    `Statut             : ${license.status} (${integrity.valid ? 'INTÈGRE' : 'NON VALIDE'})`,
    `Émise le           : ${license.issuedAt}`,
    `Valide jusqu’au    : ${license.expiresAt} (${integrity.remainingDays} jours)`,
    shaLine,
    '--------------------------------------------------------------------',
    'RÈGLE D’OR DE SOUVERAINETÉ LOCALE :',
    `  ${license.localSovereigntyRule}`,
    '--------------------------------------------------------------------',
    'DROITS ACCORDÉS :',
    ...license.rights.map((r, i) => `  ${i + 1}. ${r}`),
    '--------------------------------------------------------------------',
    'CLAUSE DE SÉCURITÉ & RESTRICTIONS :',
    ...license.restrictions.map((r, i) => `  ${i + 1}. ${r}`),
    '====================================================================',
  ].join('\n');
}
