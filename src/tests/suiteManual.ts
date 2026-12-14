import { DOCS_SECTIONS } from '../mcldz/docsData';
import {
  buildManualVun27Markdown,
  filterManualStepsAndFaq,
  MANUAL_VUN27_ASSET_PATH,
  MANUAL_VUN27_FAQ,
  MANUAL_VUN27_META,
  MANUAL_VUN27_SHORTCUTS,
  MANUAL_VUN27_STEPS,
} from '../mcldz/manualVun27';
import { assert, assertEqual, type TestSuiteDefinition } from './types';

export const manualSuite: TestSuiteDefinition = {
  id: 'manual',
  fileName: 'tests/test_manual_vun27.py',
  title: 'Manuel Utilisateur vun27 (IA22)',
  tests: [
    {
      id: 'man-1',
      name: 'Métadonnées officielles vun27 (Signature, ORCID, Doctrine)',
      run: () => {
        assertEqual(
          MANUAL_VUN27_ASSET_PATH,
          '/assets/aistudio/MANUEL-UTILISATEUR-FORGE-STUDIO-DZ-Vun27_e9eb47ae.md',
        );
        assertEqual(MANUAL_VUN27_META.signature, 'ZOUBIROU-IA-2025');
        assertEqual(MANUAL_VUN27_META.orcid, '0009-0007-7571-3178');
        assert(
          MANUAL_VUN27_META.version.includes('vun27 PUBLIC'),
          'Version vun27 PUBLIC requise.',
        );
        assert(
          MANUAL_VUN27_META.doctrine.includes('Simulation uniquement'),
          'Mention Doctrine IA22 requise.',
        );
      },
    },
    {
      id: 'man-2',
      name: 'Couverture complète des 8 étapes du workflow Forge Studio DZ',
      run: () => {
        assertEqual(MANUAL_VUN27_STEPS.length, 8);
        assertEqual(
          MANUAL_VUN27_STEPS.map((s) => s.stepNumber).join(','),
          '1,2,3,4,5,6,7,8',
        );
        const step5 = MANUAL_VUN27_STEPS[4];
        assert(
          Boolean(step5.securityWarning && step5.securityWarning.length >= 2),
          'Avertissement sécurité vun27 attendu sur étape 5.',
        );
        assertEqual(step5.targetAction, 'cib');
      },
    },
    {
      id: 'man-3',
      name: 'Présence des 5 raccourcis clavier et 7 entrées FAQ',
      run: () => {
        assertEqual(MANUAL_VUN27_SHORTCUTS.length, 5);
        assertEqual(MANUAL_VUN27_FAQ.length, 7);
        assert(
          MANUAL_VUN27_FAQ.some((q) => q.answer.includes('100% Local, 0 Web, 0 Cloud, 0 API')),
          'Mention 100% Local attendue dans la FAQ.',
        );
      },
    },
    {
      id: 'man-4',
      name: 'Filtrage textuel sur étapes et FAQ',
      run: () => {
        const cibFilter = filterManualStepsAndFaq('Edahabia');
        assert(
          cibFilter.steps.some((s) => s.stepNumber === 5),
          'L’étape 5 doit correspondre à Edahabia.',
        );
        assert(cibFilter.faq.length >= 1, 'La FAQ doit correspondre à Edahabia.');

        const emptyFilter = filterManualStepsAndFaq('terme-inexistant-xyz');
        assertEqual(emptyFilter.steps.length, 0);
        assertEqual(emptyFilter.faq.length, 0);
      },
    },
    {
      id: 'man-5',
      name: 'Génération Markdown complète & enregistrement dans DOCS_SECTIONS',
      run: () => {
        const md = buildManualVun27Markdown();
        assert(md.includes('ZOUBIROU-IA-2025'), 'Signature attendue dans le Markdown.');
        assert(
          md.includes('Étape 8 : Déployer en lot'),
          'Étape 8 attendue dans le Markdown.',
        );
        assert(md.includes('AuditChain :'), 'AuditChain attendue en pied de document.');
        const docEntry = DOCS_SECTIONS.find((d) => d.id === 'manuel-vun27');
        assert(Boolean(docEntry), 'Entrée manuel-vun27 attendue dans DOCS_SECTIONS.');
        assertEqual(docEntry!.downloadName, 'MANUEL-UTILISATEUR-FORGE-STUDIO-DZ-Vun27.md');
      },
    },
  ],
};
