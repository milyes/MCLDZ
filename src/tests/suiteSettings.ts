import { detectCardNetwork, getSmsShortCode } from '../mcldz/cib';
import { generateTemplateHtml } from '../mcldz/generator';
import {
  applyRuntimeSettings,
  createDefaultRealSettings,
  normalizeRealSettings,
  parsePrefixList,
  resetRuntimeSettings,
  validateHexColor,
} from '../mcldz/settings';
import { assert, assertEqual, type TestSuiteDefinition } from './types';

export const settingsSuite: TestSuiteDefinition = {
  id: 'settings',
  fileName: 'tests/test_settings.py',
  title: 'Paramètres Réels MCL_MILYES & synchronisation runtime',
  tests: [
    {
      id: 'set-01',
      name: 'normalizeRealSettings valide les couleurs hex et borne les montants DZD',
      run: () => {
        assertEqual(validateHexColor('#e95420', '#000000'), '#E95420');
        assertEqual(validateHexColor('red', '#123456'), '#123456');

        const normalized = normalizeRealSettings({
          payments: {
            minAmountDzd: 10,
            maxAmountDzd: 500,
            smsFeeRatePercent: 99,
          },
          subscriptionSms: {
            smsSenderId: 'mcl<script>dz',
          },
        });
        assertEqual(normalized.payments.minAmountDzd, 50);
        assertEqual(normalized.payments.maxAmountDzd, 1000);
        assertEqual(normalized.payments.smsFeeRatePercent, 15);
        assert(!normalized.subscriptionSms.smsSenderId.includes('<'), 'Sender ID assaini requis.');
      },
    },
    {
      id: 'set-02',
      name: 'parsePrefixList nettoie les préfixes BIN et conserve les valeurs uniques',
      run: () => {
        const list = parsePrefixList('6280, 4021; 6280 abc', ['6280']);
        assertEqual(list.length, 2);
        assertEqual(list[0], '6280');
        assertEqual(list[1], '4021');
      },
    },
    {
      id: 'set-03',
      name: 'applyRuntimeSettings met à jour les shortcodes, BIN et signature HTML5 en direct',
      run: () => {
        try {
          const base = createDefaultRealSettings();
          applyRuntimeSettings({
            ...base,
            forge: {
              ...base.forge,
              footerSignature: 'Propulsé par NetSecureDZ',
            },
            payments: {
              ...base.payments,
              cibPrefixes: ['9988'],
              shortCodes: {
                ...base.payments.shortCodes,
                Mobilis: '6699',
              },
            },
          });

          assertEqual(detectCardNetwork('9988000000000001'), 'CIB');
          assertEqual(getSmsShortCode('Mobilis'), '6699');
          const html = generateTemplateHtml({
            brandName: 'Test Param',
            headline: 'Titre',
            description: 'Desc',
            category: 'Tech & SaaS',
            priceDzd: 5000,
          });
          assert(
            html.includes('Propulsé par NetSecureDZ'),
            'Signature footer personnalisée attendue dans le HTML5.',
          );
        } finally {
          resetRuntimeSettings();
        }
      },
    },
  ],
};
