import { CATEGORY_PROFILES, MCLDZ_CONFIG, type BusinessCategory } from './config';
import type { LogoShape } from './logo';
import { stripTagsAndScripts } from './security';

export type PreferredEngine = 'auto' | 'gemini' | 'local';

export interface CategoryProfileSetting {
  label: string;
  accentHex: string;
  surfaceHex: string;
  defaultPriceDzd: number;
  ctaText: string;
}

export interface McldzRealSettings {
  core: {
    productName: string;
    version: string;
    certification: string;
    runtimeTag: string;
    currency: 'DZD';
    defaultPort: number;
  };
  forge: {
    defaultBrandName: string;
    defaultPrompt: string;
    defaultWilaya: string;
    defaultLogoShape: LogoShape;
    defaultIncludeCib: boolean;
    preferredEngine: PreferredEngine;
    autoPersistAiBuilds: boolean;
    promptEndpointEnabled: boolean;
    footerSignature: string;
  };
  payments: {
    minAmountDzd: number;
    maxAmountDzd: number;
    smsMaxAmountDzd: number;
    smsFeeRatePercent: number;
    luhnStrict: boolean;
    cibPrefixes: string[];
    edahabiaPrefixes: string[];
    shortCodes: {
      Mobilis: string;
      Djezzy: string;
      Ooredoo: string;
    };
  };
  subscriptionSms: {
    subscriberName: string;
    subscriberEmail: string;
    smsSenderId: string;
    smsCostPerLead: number;
    autoNotifyOnLead: boolean;
  };
  categories: Record<BusinessCategory, CategoryProfileSetting>;
  updatedAt: string;
}

const VALID_SHAPES: LogoShape[] = [
  'hex-forge',
  'crescent-spark',
  'orbit-grid',
  'monogram-shield',
];

export function validateHexColor(value: unknown, fallback: string): string {
  if (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value.trim())) {
    return value.trim().toUpperCase();
  }
  return fallback;
}

export function parsePrefixList(raw: unknown, fallback: string[]): string[] {
  const items = Array.isArray(raw)
    ? raw.map((v) => String(v))
    : typeof raw === 'string'
      ? raw.split(/[\s,;]+/)
      : [];
  const cleaned = items
    .map((item) => item.replace(/\D/g, '').slice(0, 8))
    .filter((item) => item.length >= 2);
  if (cleaned.length === 0) return [...fallback];
  return Array.from(new Set(cleaned)).slice(0, 12);
}

function clampInt(raw: unknown, min: number, max: number, fallback: number): number {
  const num = Number(raw);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}

function cleanShortCode(raw: unknown, fallback: string): string {
  const digits = String(raw ?? '').replace(/\D/g, '').slice(0, 6);
  return digits.length >= 3 ? digits : fallback;
}

export function createDefaultRealSettings(): McldzRealSettings {
  return {
    core: {
      productName: MCLDZ_CONFIG.product,
      version: MCLDZ_CONFIG.version,
      certification: MCLDZ_CONFIG.certification,
      runtimeTag: MCLDZ_CONFIG.runtimeTag,
      currency: 'DZD',
      defaultPort: MCLDZ_CONFIG.defaultPort,
    },
    forge: {
      defaultBrandName: 'Fatora Cloud',
      defaultPrompt:
        'SaaS de facturation algérienne (NIF, NIS, RC, timbre fiscal) avec export comptable et tableau de bord trésorerie.',
      defaultWilaya: 'Alger',
      defaultLogoShape: 'hex-forge',
      defaultIncludeCib: true,
      preferredEngine: 'auto',
      autoPersistAiBuilds: true,
      promptEndpointEnabled: true,
      footerSignature: 'Généré avec MCL_MILYES',
    },
    payments: {
      minAmountDzd: MCLDZ_CONFIG.minAmountDzd,
      maxAmountDzd: MCLDZ_CONFIG.maxAmountDzd,
      smsMaxAmountDzd: 25000,
      smsFeeRatePercent: 2,
      luhnStrict: true,
      cibPrefixes: [...MCLDZ_CONFIG.cibPrefixes],
      edahabiaPrefixes: [...MCLDZ_CONFIG.edahabiaPrefixes],
      shortCodes: {
        Mobilis: '6600',
        Djezzy: '7700',
        Ooredoo: '5500',
      },
    },
    subscriptionSms: {
      subscriberName: 'Milyes Studio DZ',
      subscriberEmail: 'contact@mcl-milyes.dz',
      smsSenderId: 'MCL_MILYES',
      smsCostPerLead: 1,
      autoNotifyOnLead: false,
    },
    categories: {
      'E-Commerce': {
        label: CATEGORY_PROFILES['E-Commerce'].label,
        accentHex: CATEGORY_PROFILES['E-Commerce'].accentHex,
        surfaceHex: CATEGORY_PROFILES['E-Commerce'].surfaceHex,
        defaultPriceDzd: CATEGORY_PROFILES['E-Commerce'].defaultPriceDzd,
        ctaText: CATEGORY_PROFILES['E-Commerce'].ctaText,
      },
      Services: {
        label: CATEGORY_PROFILES.Services.label,
        accentHex: CATEGORY_PROFILES.Services.accentHex,
        surfaceHex: CATEGORY_PROFILES.Services.surfaceHex,
        defaultPriceDzd: CATEGORY_PROFILES.Services.defaultPriceDzd,
        ctaText: CATEGORY_PROFILES.Services.ctaText,
      },
      'Tech & SaaS': {
        label: CATEGORY_PROFILES['Tech & SaaS'].label,
        accentHex: CATEGORY_PROFILES['Tech & SaaS'].accentHex,
        surfaceHex: CATEGORY_PROFILES['Tech & SaaS'].surfaceHex,
        defaultPriceDzd: CATEGORY_PROFILES['Tech & SaaS'].defaultPriceDzd,
        ctaText: CATEGORY_PROFILES['Tech & SaaS'].ctaText,
      },
      Restauration: {
        label: CATEGORY_PROFILES.Restauration.label,
        accentHex: CATEGORY_PROFILES.Restauration.accentHex,
        surfaceHex: CATEGORY_PROFILES.Restauration.surfaceHex,
        defaultPriceDzd: CATEGORY_PROFILES.Restauration.defaultPriceDzd,
        ctaText: CATEGORY_PROFILES.Restauration.ctaText,
      },
      Éducation: {
        label: CATEGORY_PROFILES.Éducation.label,
        accentHex: CATEGORY_PROFILES.Éducation.accentHex,
        surfaceHex: CATEGORY_PROFILES.Éducation.surfaceHex,
        defaultPriceDzd: CATEGORY_PROFILES.Éducation.defaultPriceDzd,
        ctaText: CATEGORY_PROFILES.Éducation.ctaText,
      },
    },
    updatedAt: new Date().toISOString(),
  };
}

export function normalizeRealSettings(
  raw: unknown,
  fallback: McldzRealSettings = createDefaultRealSettings(),
): McldzRealSettings {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const coreIn = (input.core && typeof input.core === 'object' ? input.core : {}) as Record<string, unknown>;
  const forgeIn = (input.forge && typeof input.forge === 'object' ? input.forge : {}) as Record<string, unknown>;
  const payIn = (input.payments && typeof input.payments === 'object' ? input.payments : {}) as Record<string, unknown>;
  const subIn = (input.subscriptionSms && typeof input.subscriptionSms === 'object'
    ? input.subscriptionSms
    : {}) as Record<string, unknown>;
  const catsIn = (input.categories && typeof input.categories === 'object' ? input.categories : {}) as Record<
    string,
    unknown
  >;
  const shortCodesIn = (payIn.shortCodes && typeof payIn.shortCodes === 'object'
    ? payIn.shortCodes
    : {}) as Record<string, unknown>;

  const minAmountDzd = clampInt(payIn.minAmountDzd, 50, 50000, fallback.payments.minAmountDzd);
  const maxAmountDzd = Math.max(
    minAmountDzd + 100,
    clampInt(payIn.maxAmountDzd, 1000, 10000000, fallback.payments.maxAmountDzd),
  );
  const smsMaxAmountDzd = Math.min(
    maxAmountDzd,
    Math.max(minAmountDzd, clampInt(payIn.smsMaxAmountDzd, 500, 200000, fallback.payments.smsMaxAmountDzd)),
  );

  const logoShapeRaw = forgeIn.defaultLogoShape;
  const defaultLogoShape: LogoShape = VALID_SHAPES.includes(logoShapeRaw as LogoShape)
    ? (logoShapeRaw as LogoShape)
    : fallback.forge.defaultLogoShape;

  const preferredEngineRaw = forgeIn.preferredEngine;
  const preferredEngine: PreferredEngine =
    preferredEngineRaw === 'gemini' || preferredEngineRaw === 'local' || preferredEngineRaw === 'auto'
      ? preferredEngineRaw
      : fallback.forge.preferredEngine;

  const senderRaw = stripTagsAndScripts(subIn.smsSenderId, 16)
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '')
    .slice(0, 11);

  const categories = {} as Record<BusinessCategory, CategoryProfileSetting>;
  for (const cat of MCLDZ_CONFIG.categories) {
    const baseCat = fallback.categories[cat];
    const catIn = (catsIn[cat] && typeof catsIn[cat] === 'object' ? catsIn[cat] : {}) as Record<string, unknown>;
    categories[cat] = {
      label: stripTagsAndScripts(catIn.label, 48) || baseCat.label,
      accentHex: validateHexColor(catIn.accentHex, baseCat.accentHex),
      surfaceHex: validateHexColor(catIn.surfaceHex, baseCat.surfaceHex),
      defaultPriceDzd: clampInt(catIn.defaultPriceDzd, minAmountDzd, maxAmountDzd, baseCat.defaultPriceDzd),
      ctaText: stripTagsAndScripts(catIn.ctaText, 64) || baseCat.ctaText,
    };
  }

  return {
    core: {
      productName: stripTagsAndScripts(coreIn.productName, 48) || fallback.core.productName,
      version: stripTagsAndScripts(coreIn.version, 16) || fallback.core.version,
      certification: stripTagsAndScripts(coreIn.certification, 32) || fallback.core.certification,
      runtimeTag: stripTagsAndScripts(coreIn.runtimeTag, 24) || fallback.core.runtimeTag,
      currency: 'DZD',
      defaultPort: clampInt(coreIn.defaultPort, 1024, 65535, fallback.core.defaultPort),
    },
    forge: {
      defaultBrandName: stripTagsAndScripts(forgeIn.defaultBrandName, 64) || fallback.forge.defaultBrandName,
      defaultPrompt: stripTagsAndScripts(forgeIn.defaultPrompt, 1000) || fallback.forge.defaultPrompt,
      defaultWilaya: stripTagsAndScripts(forgeIn.defaultWilaya, 60) || fallback.forge.defaultWilaya,
      defaultLogoShape,
      defaultIncludeCib:
        typeof forgeIn.defaultIncludeCib === 'boolean'
          ? forgeIn.defaultIncludeCib
          : fallback.forge.defaultIncludeCib,
      preferredEngine,
      autoPersistAiBuilds:
        typeof forgeIn.autoPersistAiBuilds === 'boolean'
          ? forgeIn.autoPersistAiBuilds
          : fallback.forge.autoPersistAiBuilds,
      promptEndpointEnabled:
        typeof forgeIn.promptEndpointEnabled === 'boolean'
          ? forgeIn.promptEndpointEnabled
          : fallback.forge.promptEndpointEnabled,
      footerSignature: stripTagsAndScripts(forgeIn.footerSignature, 80) || fallback.forge.footerSignature,
    },
    payments: {
      minAmountDzd,
      maxAmountDzd,
      smsMaxAmountDzd,
      smsFeeRatePercent: clampInt(payIn.smsFeeRatePercent, 0, 15, fallback.payments.smsFeeRatePercent),
      luhnStrict:
        typeof payIn.luhnStrict === 'boolean' ? payIn.luhnStrict : fallback.payments.luhnStrict,
      cibPrefixes: parsePrefixList(payIn.cibPrefixes, fallback.payments.cibPrefixes),
      edahabiaPrefixes: parsePrefixList(payIn.edahabiaPrefixes, fallback.payments.edahabiaPrefixes),
      shortCodes: {
        Mobilis: cleanShortCode(shortCodesIn.Mobilis, fallback.payments.shortCodes.Mobilis),
        Djezzy: cleanShortCode(shortCodesIn.Djezzy, fallback.payments.shortCodes.Djezzy),
        Ooredoo: cleanShortCode(shortCodesIn.Ooredoo, fallback.payments.shortCodes.Ooredoo),
      },
    },
    subscriptionSms: {
      subscriberName:
        stripTagsAndScripts(subIn.subscriberName, 64) || fallback.subscriptionSms.subscriberName,
      subscriberEmail:
        stripTagsAndScripts(subIn.subscriberEmail, 96) || fallback.subscriptionSms.subscriberEmail,
      smsSenderId: senderRaw || fallback.subscriptionSms.smsSenderId,
      smsCostPerLead: clampInt(subIn.smsCostPerLead, 1, 10, fallback.subscriptionSms.smsCostPerLead),
      autoNotifyOnLead:
        typeof subIn.autoNotifyOnLead === 'boolean'
          ? subIn.autoNotifyOnLead
          : fallback.subscriptionSms.autoNotifyOnLead,
    },
    categories,
    updatedAt:
      typeof input.updatedAt === 'string' && input.updatedAt.trim()
        ? input.updatedAt
        : new Date().toISOString(),
  };
}

let runtimeSettings: McldzRealSettings = createDefaultRealSettings();

export function getRuntimeSettings(): McldzRealSettings {
  return runtimeSettings;
}

export function applyRuntimeSettings(next: unknown): McldzRealSettings {
  runtimeSettings = normalizeRealSettings(next, runtimeSettings);
  runtimeSettings.updatedAt = new Date().toISOString();
  return runtimeSettings;
}

export function resetRuntimeSettings(): McldzRealSettings {
  runtimeSettings = createDefaultRealSettings();
  return runtimeSettings;
}
