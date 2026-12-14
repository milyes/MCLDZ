import {
  activateNetsecureProLicense,
  createDefaultNetsecureProLicense,
  renderLicenseCertificateText,
  validateLicenseKey,
  verifyLicenseIntegrity,
} from '../mcldz/license';
import { assert, assertEqual, type TestSuiteDefinition } from './types';

export const licenseSuite: TestSuiteDefinition = {
  id: 'license',
  fileName: 'tests/test_license_ai23n.py',
  title: 'Licence NETSECUREPRO IA Innovation AI23N',
  tests: [
    {
      id: 'lic-01',
      name: 'Valide les clés officielles NETSECUREPRO AI23N et rejette les clés invalides',
      run: () => {
        const ok = validateLicenseKey('NSP-AI23N-PRO-2026');
        assert(ok.valid, 'La clé officielle NSP-AI23N-PRO-2026 doit être valide.');
        assertEqual(ok.edition, 'AI23N-INNOVATION-PRO');

        const bad = validateLicenseKey('INVALID-KEY-00');
        assert(!bad.valid, 'Une clé malformée doit être rejetée.');
      },
    },
    {
      id: 'lic-02',
      name: 'verifyLicenseIntegrity détecte une empreinte intacte et une altération',
      run: () => {
        const lic = createDefaultNetsecureProLicense();
        const ok = verifyLicenseIntegrity(lic);
        assert(ok.valid, 'La licence par défaut doit passer le contrôle d’intégrité.');
        assert(ok.remainingDays >= 364, 'Durée de validité attendue >= 364 jours.');

        const tampered = { ...lic, holderName: 'Intruder' };
        const bad = verifyLicenseIntegrity(tampered);
        assert(!bad.valid, 'Une licence altérée doit échouer au contrôle cryptographique.');
      },
    },
    {
      id: 'lic-03',
      name: 'activateNetsecureProLicense et renderLicenseCertificateText produisent un certificat complet',
      run: () => {
        const base = createDefaultNetsecureProLicense();
        const res = activateNetsecureProLicense(base, {
          licenseKey: 'NSP-AI23N-58W-VIP',
          holderName: 'Atelier Oran DZ',
          holderEmail: 'oran@netsecurepro.dz',
        });
        assert(res.ok, 'Activation attendue avec NSP-AI23N-58W-VIP.');
        assertEqual(res.license.edition, 'AI23N-ENTERPRISE-58W');

        const cert = renderLicenseCertificateText(res.license);
        assert(cert.includes('NETSECUREPRO IA'), 'Mention NETSECUREPRO IA requise.');
        assert(cert.includes('Atelier Oran DZ'), 'Titulaire attendu dans le certificat.');
        assert(cert.includes('INTÈGRE'), 'Statut INTÈGRE attendu dans le certificat.');
      },
    },
  ],
};
