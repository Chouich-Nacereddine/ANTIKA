import { LegalTexts } from '../../models/legal.model';

/** Based on Moroccan laws 31-08 (consumers) and 09-08 (personal data). Keep fr.ts, en.ts and ar.ts in step. */
export const LEGAL_FR: LegalTexts = {
  terms: {
    title: 'Conditions générales de vente',
    intro:
      "Ces conditions s'appliquent à toutes les commandes passées sur le site {{brand}} par un consommateur, pour une livraison au Maroc.",
    sections: [
      {
        title: '1. Le vendeur',
        list: [
          'Nom ou raison sociale : {{company}}',
          'Forme juridique : {{form}}',
          'Adresse : {{street}}',
          'Téléphone : {{phone}}',
          'E-mail : {{email}}',
          'Registre de commerce : {{rc}}',
          'ICE : {{ice}}',
        ],
      },
      {
        title: '2. Les produits',
        text: [
          'Nous vendons des pièces neuves, fabriquées à la main. Les caractéristiques principales de chaque pièce sont indiquées sur sa page.',
          "Le travail à la main crée de petites différences de forme, de teinte ou de gravure d'une pièce à l'autre.",
        ],
      },
      {
        title: '3. Les prix',
        text: [
          'Les prix sont indiqués en dirhams marocains (MAD). Le total à payer, livraison comprise, est affiché dans le panier avant la confirmation.',
          "Les prix et les offres sont valables tant qu'ils sont affichés sur le site. Le prix appliqué est celui affiché au moment de la commande.",
        ],
      },
      {
        title: '4. La commande',
        list: [
          'Vous choisissez vos pièces et vérifiez votre panier. Vous pouvez le modifier à tout moment.',
          'Vous indiquez vos coordonnées, acceptez ces conditions et confirmez la commande.',
          'Un message contenant le détail de la commande se prépare dans WhatsApp. Vous nous le transmettez en appuyant sur Envoyer.',
          'Nous vous contactons pour confirmer la commande. La vente est conclue à ce moment-là.',
        ],
      },
      {
        title: '5. Le paiement',
        text: ['Vous payez en espèces, à la réception de votre commande. Aucun paiement ne vous est demandé avant la livraison.'],
      },
      {
        title: '6. La livraison',
        text: [
          'Nous livrons partout au Maroc. Frais de livraison : {{shipping}}. Délai de livraison après confirmation : {{delay}}.',
          "Si une pièce n'est plus disponible, nous vous en informons et vous pouvez annuler. Toute somme déjà versée est remboursée au plus tard dans les 15 jours suivant son paiement.",
        ],
      },
      {
        title: '7. Le droit de rétractation',
        text: [
          "Vous avez 7 jours à compter de la réception pour changer d'avis, sans donner de raison et sans pénalité. Les frais de retour sont à votre charge.",
          "Ce délai passe à 30 jours si nous ne vous avons pas confirmé par écrit les informations prévues par la loi.",
          "Nous vous remboursons le montant total payé au plus tard 15 jours après l'exercice de ce droit.",
          "Ce droit ne s'applique pas aux pièces fabriquées selon vos indications ou nettement personnalisées.",
        ],
      },
      {
        title: '8. La garantie légale',
        text: [
          "Toutes nos pièces bénéficient de la garantie légale des défauts de la chose vendue, prévue par les articles 549 à 575 du Code des obligations et des contrats et par l'article 65 de la loi 31-08.",
          'Vous pouvez agir en justice sur cette base dans l\'année qui suit la livraison.',
          "Si une pièce arrive cassée, défectueuse ou différente de votre commande, contactez-nous : nous prenons en charge les frais de retour.",
        ],
      },
      {
        title: '9. Notre responsabilité',
        text: [
          "Nous sommes responsables de la bonne exécution de votre commande, y compris lorsqu'un transporteur intervient. Cette responsabilité est écartée si le problème vient du client, du fait imprévisible et insurmontable d'un tiers, ou d'un cas de force majeure.",
        ],
      },
      {
        title: '10. Vos données personnelles',
        text: ['La page Confidentialité et cookies explique comment nous utilisons vos données.'],
      },
      {
        title: '11. Réclamations et litiges',
        text: [
          'Pour toute réclamation, écrivez à {{email}} ou appelez le {{phone}}. Nous cherchons d\'abord une solution amiable.',
          'Le droit marocain s\'applique. Vous pouvez saisir, à votre choix, le tribunal de votre domicile ou de votre lieu de résidence, ou celui du lieu où s\'est produit le fait à l\'origine du dommage.',
        ],
      },
    ],
  },
  'delivery-returns': {
    title: 'Livraison et retours',
    intro: "L'essentiel pour recevoir votre commande, et pour la retourner si vous changez d'avis.",
    sections: [
      {
        title: 'Livraison',
        list: [
          'Zone : partout au Maroc',
          'Frais : {{shipping}}',
          'Délai après confirmation : {{delay}}',
          'Paiement : en espèces, à la réception',
        ],
      },
      {
        title: 'À la réception',
        text: [
          "Regardez l'état du colis et de la pièce. En cas de problème, prenez des photos et contactez-nous rapidement : cela nous aide à trouver une solution. Vos droits légaux restent les mêmes dans tous les cas.",
        ],
      },
      {
        title: "Vous changez d'avis",
        list: [
          "Prévenez-nous dans les 7 jours suivant la réception, par e-mail à {{email}} ou par téléphone au {{phone}}. Vous n'avez pas à donner de raison.",
          'Emballez la pièce avec soin et renvoyez-la à : {{street}}. Les frais de retour sont à votre charge.',
          'Nous vous remboursons le montant total payé au plus tard 15 jours après votre demande. Nous convenons avec vous du moyen de remboursement.',
        ],
      },
      {
        title: 'Pièce cassée, défectueuse ou différente',
        text: [
          'Contactez-nous avec votre référence de commande et quelques photos. Nous organisons le retour et nous en payons les frais.',
        ],
      },
      {
        title: 'Pièces personnalisées',
        text: [
          "Une pièce fabriquée selon vos indications ne peut pas être retournée pour un simple changement d'avis. La garantie légale des défauts s'applique quand même.",
        ],
      },
    ],
  },
  privacy: {
    title: 'Confidentialité et cookies',
    intro:
      'Cette page explique quelles données nous utilisons, pourquoi, et quels sont vos droits selon la loi marocaine 09-08.',
    sections: [
      {
        title: 'Responsable de vos données',
        text: [
          '{{company}}, {{street}}. Contact : {{email}}, {{phone}}.',
          'Références du récépissé de la CNDP : {{cndp}}',
        ],
      },
      {
        title: 'Votre commande',
        text: [
          'Nous utilisons votre nom, votre téléphone, votre ville, votre adresse et vos remarques pour confirmer, livrer et suivre votre commande. Tous les champs sont nécessaires, sauf les remarques. Sans ces informations, nous ne pouvons pas livrer.',
          "Le site ne garde pas ces données dans une base. Elles nous parviennent par le message WhatsApp que vous envoyez, et nous les transmettons au transporteur pour la livraison.",
          'Nous les conservons le temps nécessaire au suivi de la commande, à la garantie et à nos obligations légales.',
        ],
      },
      {
        title: 'Vos messages',
        text: [
          'Le formulaire de contact prépare un e-mail dans votre messagerie. Nous utilisons ce que vous écrivez uniquement pour vous répondre.',
        ],
      },
      {
        title: 'Stockage nécessaire au site',
        text: [
          'Votre navigateur garde votre langue, votre panier, votre commande en cours et votre choix sur les cookies. Ces informations font fonctionner le site et ne servent pas à la publicité.',
        ],
      },
      {
        title: 'Cookies publicitaires (Meta)',
        text: [
          "Si vous acceptez, le Pixel Meta (Facebook et Instagram) mesure l'efficacité de nos publicités et aide à les adapter. Il reçoit les pages et produits consultés, les ajouts au panier, le montant et la référence des commandes, ainsi que des informations techniques comme votre adresse IP et votre navigateur.",
          'Ces données sont reçues par Meta et peuvent être traitées hors du Maroc.',
          "Si vous refusez, le Pixel n'est pas chargé et le site fonctionne de la même façon. Votre choix est gardé 6 mois au maximum. Vous pouvez le changer à tout moment avec le lien « Gérer les cookies » en bas de page.",
        ],
      },
      {
        title: 'Autres services',
        text: [
          "Les polices d'écriture sont chargées depuis Google Fonts, qui reçoit votre adresse IP. WhatsApp applique ses propres règles de confidentialité aux messages que vous y envoyez.",
        ],
      },
      {
        title: 'Vos droits',
        text: [
          'Vous pouvez demander à consulter ou à corriger vos données, et vous opposer à leur utilisation pour un motif légitime. Vous pouvez refuser sans frais leur utilisation pour la prospection commerciale.',
          "Écrivez à {{email}} en précisant votre demande. Nous pouvons vous demander de justifier votre identité. Vous pouvez aussi vous adresser à la CNDP, l'autorité marocaine de protection des données.",
        ],
      },
    ],
  },
  'legal-notice': {
    title: 'Mentions légales',
    intro: 'Les informations sur le site {{brand}} et sur la société qui le gère.',
    sections: [
      {
        title: 'Éditeur du site',
        list: [
          'Nom ou raison sociale : {{company}}',
          'Forme juridique : {{form}}',
          'Capital social : {{capital}}',
          'Adresse ou siège social : {{street}}',
          'Registre de commerce : {{rc}}',
          'ICE : {{ice}}',
          'Identifiant fiscal : {{taxId}}',
          'Téléphone : {{phone}}',
          'E-mail : {{email}}',
        ],
      },
      { title: 'Hébergement', text: ['{{host}}'] },
      {
        title: 'Textes, photos et vidéos',
        text: [
          "Le nom {{brand}}, les textes et la présentation du site ne peuvent pas être réutilisés sans notre accord. Certaines photos et vidéos viennent d'Unsplash et de Pexels et sont utilisées selon leurs licences gratuites. Les images de la vidéo illustrent le travail du cuivre et du cuir.",
        ],
      },
    ],
  },
};
