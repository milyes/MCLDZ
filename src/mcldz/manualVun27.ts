export const MANUAL_VUN27_ASSET_PATH =
  '/assets/aistudio/MANUEL-UTILISATEUR-FORGE-STUDIO-DZ-Vun27_e9eb47ae.md';

export type ManualTargetAction =
  | 'forge'
  | 'studio'
  | 'innovation'
  | 'super-prompts'
  | 'cib'
  | 'logger'
  | 'subscription'
  | 'batch';

export interface ManualStepSpec {
  id: string;
  stepNumber: number;
  title: string;
  sectionLabel: string;
  targetAction: ManualTargetAction;
  targetButtonLabel: string;
  objective: string;
  securityWarning?: string[];
  instructions: string[];
  subItems?: string[];
  tips: string[];
}

export interface ManualShortcutSpec {
  keys: string;
  description: string;
}

export interface ManualFaqSpec {
  id: string;
  question: string;
  answer: string;
}

export const MANUAL_VUN27_META = {
  title: "Manuel d'Utilisateur — Forge Studio DZ (MCL_MILYES) — vun27",
  subtitle:
    "Guide pas-à-pas pour la création, l'édition, la monétisation et le déploiement de projets web en Algérie.",
  version: 'vun27 PUBLIC — 100% Local, 0 Web, 0 Cloud, 0 API',
  signature: 'ZOUBIROU-IA-2025',
  orcid: '0009-0007-7571-3178',
  author: 'Mohammed Ilyes Zoubirou — Fondateur NetSecurePro IA — IA22',
  liveUrl: 'https://milyes.github.io/MFL/MANUEL_UTILISATEUR_FORGE_STUDIO_DZ.md',
  doctrine:
    "Doctrine IA22 : Aucune donnée réelle n'est stockée, transmise ou journalisée vers le Cloud. Tout est local. Simulation uniquement pour les paiements.",
  footerTitle: 'NetSecurePro IA — IA22 — Z-CORE',
  footerTagline: 'Sans Cloud. Sans Docker. Sans Fuite.',
  footerVersionIp: 'Version : vun27 PUBLIC — IP 0.0.0.0',
  auditChain:
    'Chaque impulsion est une trace. Chaque trace est une preuve. Chaque preuve est une souveraineté.',
} as const;

export const MANUAL_VUN27_STEPS: ManualStepSpec[] = [
  {
    id: 'step-1',
    stepNumber: 1,
    title: 'Créer et configurer un projet web dans la Forge',
    sectionLabel: 'Forge Principale',
    targetAction: 'forge',
    targetButtonLabel: 'Ouvrir Forge Principale',
    objective:
      'Générer une page commerciale HTML5 complète et adaptée au marché algérien.',
    instructions: [
      'Accédez à la section « Forge Principale » depuis le menu de navigation de gauche.',
      'Saisissez le « Nom de marque » de votre entreprise ou projet (ex: Fatora Cloud, Atlas Craft DZ).',
      'Sélectionnez la « Wilaya / Zone » d’intervention parmi les 58 wilayas d’Algérie ou choisissez « Alger · 58 Wilayas » pour une couverture nationale.',
      'Rédigez la description de votre offre dans le champ « Description du projet ». Vous pouvez aussi sélectionner une des 20 idées préconfigurées dans le menu déroulant.',
      'Vérifiez la catégorie sectorielle détectée automatiquement (ou forcez-la au besoin : Tech & SaaS, E-Commerce, Services, Restauration, Éducation).',
      'Ajustez le « Tarif de référence en DZD » et choisissez la forme d’emblème vectoriel SVG (Hexagone, Croissant, Orbite, Bouclier).',
      'Choisissez le mode de génération : « Modèle Local » (déterministe, instantané et hors-ligne) ou « Module IA23N Local » (pitch enrichi local, sans appel externe).',
      'Cliquez sur « Compiler (Local) » ou « Générer (IA23N Local) » (raccourci : Ctrl+Entrée).',
    ],
    tips: [
      'La Forge applique systématiquement un filtre anti-XSS sur vos textes pour garantir une sécurité absolue.',
      'Vous pouvez tester l’interactivité de la page directement dans l’onglet « Aperçu Live » situé sur la colonne de droite.',
      'vun27 : Aucun appel Cloud. Tout est compilé en local.',
    ],
  },
  {
    id: 'step-2',
    stepNumber: 2,
    title: 'Personnaliser le code dans le Studio Éditeur Webapp',
    sectionLabel: 'Studio Éditeur Webapp',
    targetAction: 'studio',
    targetButtonLabel: 'Ouvrir Studio Éditeur',
    objective:
      'Modifier le balisage HTML, les styles CSS et le comportement JavaScript Vanilla de votre page.',
    instructions: [
      'Cliquez sur « Studio Éditeur Webapp » dans le menu latéral (ou cliquez sur « Ouvrir Studio » depuis un module).',
      'Le Studio charge automatiquement le code actuellement compilé dans la Forge Principale.',
      'Naviguez entre les 3 éditeurs spécialisés : « Structure HTML », « Styles CSS » et « Scripts JS ».',
      'Modifiez les textes, ajustez les couleurs avec la palette sectorielle ou ajoutez vos propres blocs interactifs.',
      'L’aperçu se rafraîchit en direct dans l’iframe sécurisée sous le formulaire de code.',
      'Pour enregistrer vos modifications dans la Forge, cliquez sur « Appliquer à la Forge Principale ».',
      'Pour télécharger le fichier complet prêt à héberger, cliquez sur « Télécharger .HTML ».',
    ],
    tips: [
      'Vous pouvez injecter des extraits prédéfinis (Hero, Grille de prix, Témoignages) en un clic grâce au menu déroulant de snippets.',
      'La touche Tabulation insère 2 espaces sans quitter le champ de texte.',
    ],
  },
  {
    id: 'step-3',
    stepNumber: 3,
    title: 'Activer et injecter les Modules IA Innovation',
    sectionLabel: 'Modules IA Innovation',
    targetAction: 'innovation',
    targetButtonLabel: 'Ouvrir Modules IA Innovation',
    objective:
      'Ajouter des fonctionnalités intelligentes prêtes pour l’Algérie (Traduction Darija, simulateur de prix, bouclier anti-fraude).',
    instructions: [
      'Rendez-vous dans la section « Modules IA Innovation ».',
      'Consultez le catalogue des modules natifs AI23N (IA-MOD-01 à IA-MOD-06).',
      'Cochez ou décochez les modules selon les besoins de votre projet.',
      'Pour créer un module personnalisé, saisissez votre consigne dans le synthétiseur supérieur et cliquez sur « Générer Module ».',
      'Prévisualisez le résultat dans l’onglet « Aperçu AI23N HTML » puis cliquez sur « Appliquer à la Forge ».',
    ],
    subItems: [
      'IA-MOD-01 : Traducteur & Assistant Darija / FR / EN',
      'IA-MOD-02 : Bouclier Anti-Fraude CIB / Edahabia',
      'IA-MOD-03 : Optimiseur Tarifaire DZD & Frais 58 Wilayas',
      'IA-MOD-04 : Concierge Commercial Conversationnel',
      'IA-MOD-05 : Générateur SEO & JSON-LD Algérie',
      'IA-MOD-06 : Catalogue Express & Panier DZD',
    ],
    tips: [
      'Les modules s’intègrent harmonieusement sans alourdir la page : ils ne requièrent aucune dépendance logicielle extérieure.',
      'Vous pouvez exporter un runtime exécutable autonome dans l’onglet « Runtime Exec ».',
    ],
  },
  {
    id: 'step-4',
    stepNumber: 4,
    title: 'Exploiter la Super Liste de Prompts Produits Exécutifs',
    sectionLabel: 'Super Liste Prompts IA',
    targetAction: 'super-prompts',
    targetButtonLabel: 'Ouvrir Super Liste Prompts IA',
    objective:
      'Générer des architectures de solutions complètes grâce à des invites produits calibrées pour l’Algérie.',
    instructions: [
      'Ouvrez l’onglet « Super Liste Prompts IA ».',
      'Parcourez les 12 commandes exécutives (CMD-01 à CMD-12) filtrables par niveau stratégique (Exécutif, Architecture, Commerce DZ, Croissance).',
      'Sélectionnez une commande dans la liste de gauche pour afficher son inspecteur technique détaillé à droite.',
      'Personnalisez les paramètres contextuels : nom de marque, wilaya et tarif DZD souhaité.',
      'La commande CLI `/prompt` et le texte du master prompt sont immédiatement recalculés.',
      'Cliquez sur « Lancer dans la Forge » pour compiler instantanément le site correspondant.',
      'Vous pouvez cocher plusieurs commandes et cliquer sur « Exporter .MD », « Exporter .JSON » ou « Pack .PKG » pour générer un lot complet.',
    ],
    tips: [
      'Chaque commande produit est livrée avec exactement 3 livrables concrets et une commande d’exécution reproductible.',
    ],
  },
  {
    id: 'step-5',
    stepNumber: 5,
    title: 'Simuler des paiements CIB, Edahabia, SMS Crédit & Recharge',
    sectionLabel: 'Paiements CIB · SMS · Recharge',
    targetAction: 'cib',
    targetButtonLabel: 'Ouvrir Paiements CIB · SMS',
    objective:
      'Tester l’encaissement sécurisé et enregistrer des transactions valides dans le système.',
    securityWarning: [
      'SÉCURITÉ vun27 — LIRE AVANT TOUT TEST :',
      'Aucun numéro de carte réel n’est stocké, transmis ou journalisé. Simulation locale uniquement.',
      'Utilisez uniquement les cartes de test fournies par l’interface. Ne saisissez jamais une vraie carte CIB / Edahabia.',
    ],
    instructions: [
      'Accédez à la section « Paiements CIB · SMS · Recharge ».',
      'Sélectionnez l’un des 3 modes de règlement (Carte CIB / Edahabia, Paiement SMS Crédit ou Recharge Carte Abonnement).',
      'Cliquez sur le bouton de validation du règlement.',
      'La transaction est immédiatement validée et ajoutée au registre des leads et au journal comptable.',
    ],
    subItems: [
      '1. « Carte CIB / Edahabia » : Saisissez un numéro de carte à 16 chiffres (utilisez les boutons de remplissage test). Le contrôle Luhn vérifie la validité mathématique du numéro en direct.',
      '2. « Paiement SMS Crédit » : Choisissez un palier (500, 1 000, 2 000 ou 5 000 DZD), renseignez un numéro mobile algérien (+213 5/6/7) et validez le code court opérateur (Mobilis 6600, Djezzy 7700, Ooredoo 5500).',
      '3. « Recharge Carte Abonnement » : Sélectionnez une formule (30, 90 ou 365 jours) et saisissez un code PIN à 14-16 chiffres.',
    ],
    tips: [
      'Le composant affiche en temps réel une carte bancaire virtuelle aux couleurs du réseau détecté (CIB SATIM ou Edahabia).',
      'Les numéros de cartes sont toujours masqués sous la forme 6280 **** **** 0008 pour respecter les normes de confidentialité.',
      'vun27 : Masquage avant journalisation. Aucune donnée bancaire réelle ne quitte l’appareil.',
    ],
  },
  {
    id: 'step-6',
    stepNumber: 6,
    title: 'Gérer les prospects et envoyer des notifications SMS instantanées',
    sectionLabel: 'Leads & Journaux',
    targetAction: 'logger',
    targetButtonLabel: 'Ouvrir Leads & Journaux',
    objective:
      'Analyser l’activité commerciale et notifier directement les clients par SMS.',
    instructions: [
      'Ouvrez la section « Leads & Journaux ».',
      'Consultez les graphiques analytiques Recharts interactifs (tendance journalière 7/14/30 jours, anneau des paiements et répartition par wilaya).',
      'Filtrez la liste des leads par recherche textuelle, par secteur d’activité ou par wilaya (filtre des 58 wilayas).',
      'Pour notifier un lead par SMS : cliquez sur le bouton « SMS » sur la ligne du client ou ouvrez le gestionnaire « Crédits SMS » en haut de page.',
      'Sélectionnez un modèle de message (confirmation de commande, expédition colis 58 wilayas ou relance) et cliquez sur « Envoyer SMS ».',
      'Pour exporter l’ensemble des données : cliquez sur « CSV » (pour tableur Excel) ou « JSON complet ».',
    ],
    tips: [
      'Activez l’option « Auto-SMS nouveaux leads » dans la modale SMS pour que chaque nouveau client reçoive automatiquement une confirmation.',
    ],
  },
  {
    id: 'step-7',
    stepNumber: 7,
    title: 'Renouveler sa licence Forge Studio DZ par Carte ou Voucher',
    sectionLabel: 'Abonnement & Vouchers',
    targetAction: 'subscription',
    targetButtonLabel: 'Ouvrir Abonnement & Vouchers',
    objective:
      'Prolonger la durée de validité de sa licence et obtenir des crédits SMS bonus.',
    instructions: [
      'Cliquez sur le bouton « Abonnement Forge » situé en bas de la barre latérale gauche (ou sur « Renouveler par Carte / Voucher » dans la passerelle de paiement).',
      'La modale de renouvellement affiche votre formule active et le nombre de jours restants.',
      'Pour utiliser un voucher promo, cliquez sur l’un des codes rapides proposés (ex: FORGE-PRO-30, DZ58-PACK-90, MILYES-VIP-365, FORGE-SMS-BOOST).',
      'Pour utiliser une carte physique de recharge, saisissez le code PIN à 14 ou 16 chiffres (ou cliquez sur « Générer PIN carte test » pour un essai).',
      'Vérifiez vos coordonnées d’abonné et cliquez sur « Activer et renouveler ».',
      'Votre date d’expiration est prolongée immédiatement et les crédits SMS bonus sont crédités sur votre portefeuille.',
    ],
    tips: [
      'Chaque renouvellement génère une entrée officielle dans l’historique des transactions et conserve la traçabilité complète de vos licences.',
    ],
  },
  {
    id: 'step-8',
    stepNumber: 8,
    title: 'Déployer en lot et exporter les packages AI23N (.BIN / .PKG)',
    sectionLabel: 'Déploiement Batch & Export',
    targetAction: 'batch',
    targetButtonLabel: 'Ouvrir Déploiement Batch',
    objective:
      'Générer des lots complets de sites web et conditionner des archives exécutables pour vos clients.',
    instructions: [
      'Rendez-vous dans la section « Déploiement Batch ».',
      'Choisissez le périmètre de génération : « Toutes les catégories » (20 sites complets) ou un secteur précis.',
      'Configurez les options communes : inclusion du widget CIB et style d’emblème vectoriel SVG.',
      'Cliquez sur « Lancer le déploiement réel ».',
      'Le système compile chaque site individuellement, crée l’archive binaire .BIN et sauvegarde les fichiers dans le répertoire `data/builds/`.',
      'Pour distribuer un site à un client final : cliquez sur le bouton « .PKG » pour télécharger une archive autonome prête à exécuter sans installation préalable.',
      'Vous pouvez aussi tester l’exécution locale via le bouton « AI23N BUILD HTML Exec.pkg /prompt ».',
    ],
    tips: [
      'Les fichiers .BIN respectent le format binaire certifié MCL_MILYES débutant par l’en-tête hexadécimal 41 49 32 33 4E.',
      'Modèle client : NetSecurePro IA fournit formation et service. Le client stocke ses propres données / serveur. Aucun stockage central.',
    ],
  },
];

export const MANUAL_VUN27_SHORTCUTS: ManualShortcutSpec[] = [
  {
    keys: 'Ctrl + Entrée (ou Cmd + Entrée)',
    description:
      'Compiler le projet, appliquer les modifications de code ou synthétiser une invite.',
  },
  {
    keys: 'Échap (Escape)',
    description:
      'Fermer la boîte de dialogue active ou annuler les modifications de code non appliquées.',
  },
  {
    keys: 'autoscrollshow (CLI) ou Bouton Dédié',
    description:
      'Lancer ou mettre en pause le défilement automatique cinématique (AutoScroll Show) sur l’aperçu.',
  },
  {
    keys: 'Ctrl + S (ou Cmd + S)',
    description: 'Télécharger immédiatement le fichier index.html généré.',
  },
  {
    keys: 'Tabulation (Tab)',
    description: 'Insérer une indentation de 2 espaces sans quitter la zone de saisie.',
  },
];

export const MANUAL_VUN27_FAQ: ManualFaqSpec[] = [
  {
    id: 'faq-1',
    question: "Qu'est-ce que MCL_MILYES et Forge Studio DZ ?",
    answer:
      "MCL_MILYES est une suite logicielle algérienne conçue pour générer, éditer, tester et déployer des applications web commerciales autonomes adaptées au marché algérien (monnaie en DZD, couverture des 58 wilayas, passerelle CIB/Edahabia et télécoms +213). Forge Studio DZ en est l'environnement graphique interactif.",
  },
  {
    id: 'faq-2',
    question: 'Comment sont gérées les cartes CIB SATIM et Edahabia ?',
    answer:
      "La passerelle intègre un analyseur de préfixes BIN officiel (6280, 4021, 4539 pour CIB SATIM ; 628058 et 6036 pour Edahabia Algérie Poste) couplé à l'algorithme de Luhn pour valider la clé de contrôle. Toutes les coordonnées sont masquées avant journalisation afin de respecter les standards de sécurité bancaire. vun27 : Simulation locale uniquement. Aucune carte réelle stockée, transmise ou journalisée.",
  },
  {
    id: 'faq-3',
    question: "Comment fonctionne la couverture des 58 wilayas d'Algérie ?",
    answer:
      "L'ensemble des modules de l'application utilise le référentiel officiel des 58 wilayas (01 Adrar jusqu'à 58 El Meniaa). Les sélecteurs permettent de cibler une wilaya spécifique ou l'option nationale « Alger · 58 Wilayas ». Les frais de transport sont automatiquement ajustés selon la région géographique (Centre 400 DZD, Est/Ouest 600-650 DZD, Sud 850-1450 DZD).",
  },
  {
    id: 'faq-4',
    question: 'Comment acheter et utiliser les crédits SMS pour les leads ?',
    answer:
      'Dans la fenêtre « Crédits SMS Leads », vous pouvez acquérir des packs de 100, 500 ou 2 000 SMS payables par CIB, Edahabia, SMS crédit ou carte d’abonnement. Ces crédits permettent d’envoyer des notifications instantanées personnalisées aux numéros mobiles algériens valides (+213 5/6/7).',
  },
  {
    id: 'faq-5',
    question: 'Comment renouveler un abonnement avec un voucher ou une carte recharge ?',
    answer:
      'Ouvrez la fenêtre de renouvellement depuis la barre latérale ou la passerelle de paiement. Saisissez votre code voucher (ex: FORGE-PRO-30, DZ58-PACK-90, MILYES-VIP-365) ou un code PIN de carte de recharge à 14-16 chiffres. La validation prolonge immédiatement votre licence et octroie des crédits SMS bonus.',
  },
  {
    id: 'faq-6',
    question: 'Que contiennent les formats de livraison .HTML, .BIN et .PKG ?',
    answer:
      "Le fichier .HTML est une page autonome complète (HTML5/CSS3/JS Vanilla) hébergeable sur n'importe quel serveur web standard. Le fichier .BIN est une archive binaire certifiée MCL_MILYES (en-tête 41 49 32 33 4E = AI23N). Le fichier .PKG est une archive autonome prête à exécuter sans installation préalable, 100% locale.",
  },
  {
    id: 'faq-7',
    question: 'Le manuel vun27 utilise-t-il le Cloud ?',
    answer:
      "Non. vun27 : 100% Local, 0 Web, 0 Cloud, 0 API. Le mode Cloud de l'ancienne version est remplacé par « Module IA23N Local ».",
  },
];

export function filterManualStepsAndFaq(query: string): {
  steps: ManualStepSpec[];
  faq: ManualFaqSpec[];
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      steps: MANUAL_VUN27_STEPS,
      faq: MANUAL_VUN27_FAQ,
    };
  }

  const steps = MANUAL_VUN27_STEPS.filter((step) => {
    const haystack = [
      step.title,
      step.sectionLabel,
      step.objective,
      ...step.instructions,
      ...(step.subItems ?? []),
      ...step.tips,
      ...(step.securityWarning ?? []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  const faq = MANUAL_VUN27_FAQ.filter(
    (item) =>
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q),
  );

  return { steps, faq };
}

export function buildManualVun27Markdown(): string {
  const lines: string[] = [
    `# ${MANUAL_VUN27_META.title}`,
    '',
    MANUAL_VUN27_META.subtitle,
    '',
    `**Version :** ${MANUAL_VUN27_META.version}`,
    `**Signature :** ${MANUAL_VUN27_META.signature}`,
    `**ORCID :** ${MANUAL_VUN27_META.orcid}`,
    `**Auteur :** ${MANUAL_VUN27_META.author}`,
    `**Lien live :** ${MANUAL_VUN27_META.liveUrl}`,
    '',
    `> **${MANUAL_VUN27_META.doctrine.split(' : ')[0]} :** ${MANUAL_VUN27_META.doctrine.split(' : ').slice(1).join(' : ')}`,
    '',
    '## Sommaire des Étapes',
    '',
    ...MANUAL_VUN27_STEPS.map(
      (s) => `${s.stepNumber}. ${s.title} — *${s.sectionLabel}*`,
    ),
    '',
  ];

  for (const step of MANUAL_VUN27_STEPS) {
    lines.push(`## Étape ${step.stepNumber} : ${step.title}`, '');
    lines.push(`**Section** : ${step.sectionLabel} | **Objectif** : ${step.objective}`, '');
    if (step.securityWarning && step.securityWarning.length > 0) {
      for (const w of step.securityWarning) {
        lines.push(`> ⚠️ ${w}`);
      }
      lines.push('');
    }
    for (const instr of step.instructions) {
      lines.push(`- ${instr}`);
    }
    if (step.subItems && step.subItems.length > 0) {
      for (const sub of step.subItems) {
        lines.push(`  - ${sub}`);
      }
    }
    lines.push('');
    for (const tip of step.tips) {
      lines.push(`> 💡 ${tip}`);
    }
    lines.push('');
  }

  lines.push('## Raccourcis Clavier & Commandes Rapides', '');
  for (const sc of MANUAL_VUN27_SHORTCUTS) {
    lines.push(`- \`${sc.keys}\` : ${sc.description}`);
  }
  lines.push('', '## Foire Aux Questions (FAQ)', '');
  for (const item of MANUAL_VUN27_FAQ) {
    lines.push(`### ${item.question}`, '', item.answer, '');
  }
  lines.push(
    '---',
    '',
    `**${MANUAL_VUN27_META.footerTitle}**`,
    `**${MANUAL_VUN27_META.footerTagline}**`,
    `**Signature :** ${MANUAL_VUN27_META.signature} | **ORCID :** ${MANUAL_VUN27_META.orcid}`,
    `**${MANUAL_VUN27_META.footerVersionIp}**`,
    `**AuditChain :** ${MANUAL_VUN27_META.auditChain}`,
    '',
  );

  return lines.join('\n');
}
