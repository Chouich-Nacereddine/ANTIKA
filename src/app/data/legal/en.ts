import { LegalTexts } from '../../models/legal.model';

export const LEGAL_EN: LegalTexts = {
  terms: {
    title: 'Terms of sale',
    intro:
      'These terms apply to every order placed on the {{brand}} website by a consumer, for delivery in Morocco.',
    sections: [
      {
        title: '1. The seller',
        list: [
          'Name or company name: {{company}}',
          'Legal form: {{form}}',
          'Address: {{street}}',
          'Phone: {{phone}}',
          'Email: {{email}}',
          'Trade register: {{rc}}',
          'ICE (business identifier): {{ice}}',
        ],
      },
      {
        title: '2. The products',
        text: [
          'We sell new, handmade pieces. The main characteristics of each piece are given on its page.',
          'Working by hand creates small differences in shape, shade or engraving from one piece to another.',
        ],
      },
      {
        title: '3. Prices',
        text: [
          'Prices are in Moroccan dirhams (MAD). The total to pay, including delivery, is shown in the cart before you confirm.',
          'Prices and offers are valid for as long as they are shown on the site. The price that applies is the one shown when you order.',
        ],
      },
      {
        title: '4. Your order',
        list: [
          'You choose your pieces and check your cart. You can change it at any time.',
          'You enter your details, accept these terms and confirm the order.',
          'A message with the order details is prepared in WhatsApp. You pass it on to us by pressing Send.',
          'We contact you to confirm the order. The sale is concluded at that moment.',
        ],
      },
      {
        title: '5. Payment',
        text: ['You pay in cash when you receive your order. We ask for no payment before delivery.'],
      },
      {
        title: '6. Delivery',
        text: [
          'We deliver everywhere in Morocco. Delivery cost: {{shipping}}. Delivery time after confirmation: {{delay}}.',
          'If a piece is no longer available, we tell you and you can cancel. Any amount already paid is refunded within 15 days of its payment at the latest.',
        ],
      },
      {
        title: '7. Right of withdrawal',
        text: [
          'You have 7 days from receipt to change your mind, without giving a reason and without penalty. You pay the return costs.',
          'This period becomes 30 days if we have not confirmed in writing the information required by law.',
          'We refund the full amount paid no later than 15 days after you use this right.',
          'This right does not apply to pieces made to your instructions or clearly personalised.',
        ],
      },
      {
        title: '8. Legal guarantee',
        text: [
          'All our pieces are covered by the legal guarantee against defects, set out in articles 549 to 575 of the Moroccan Code of Obligations and Contracts and in article 65 of law 31-08.',
          'You can take legal action on this basis within one year of delivery.',
          'If a piece arrives broken, faulty or different from your order, contact us: we pay the return costs.',
        ],
      },
      {
        title: '9. Our responsibility',
        text: [
          'We are responsible for carrying out your order properly, including when a carrier is involved. This does not apply if the problem is caused by the customer, by an unforeseeable and insurmountable act of a third party, or by force majeure.',
        ],
      },
      {
        title: '10. Your personal data',
        text: ['The Privacy and cookies page explains how we use your data.'],
      },
      {
        title: '11. Complaints and disputes',
        text: [
          'For any complaint, write to {{email}} or call {{phone}}. We look for a friendly solution first.',
          'Moroccan law applies. You may choose the court of your home or place of residence, or the court of the place where the event that caused the damage occurred.',
        ],
      },
    ],
  },
  'delivery-returns': {
    title: 'Delivery and returns',
    intro: 'What you need to know to receive your order, and to return it if you change your mind.',
    sections: [
      {
        title: 'Delivery',
        list: [
          'Area: everywhere in Morocco',
          'Cost: {{shipping}}',
          'Time after confirmation: {{delay}}',
          'Payment: in cash, on receipt',
        ],
      },
      {
        title: 'When you receive it',
        text: [
          'Look at the condition of the parcel and the piece. If there is a problem, take photos and contact us quickly: it helps us find a solution. Your legal rights stay the same in every case.',
        ],
      },
      {
        title: 'You change your mind',
        list: [
          'Tell us within 7 days of receipt, by email at {{email}} or by phone at {{phone}}. You do not have to give a reason.',
          'Pack the piece carefully and send it back to: {{street}}. You pay the return costs.',
          'We refund the full amount paid no later than 15 days after your request. We agree on the refund method with you.',
        ],
      },
      {
        title: 'Broken, faulty or different piece',
        text: ['Contact us with your order reference and a few photos. We organise the return and pay for it.'],
      },
      {
        title: 'Personalised pieces',
        text: [
          'A piece made to your instructions cannot be returned just because you changed your mind. The legal guarantee against defects still applies.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy and cookies',
    intro: 'This page explains which data we use, why, and what your rights are under Moroccan law 09-08.',
    sections: [
      {
        title: 'Who is responsible for your data',
        text: [
          '{{company}}, {{street}}. Contact: {{email}}, {{phone}}.',
          'CNDP receipt references: {{cndp}}',
        ],
      },
      {
        title: 'Your order',
        text: [
          'We use your name, phone, city, address and notes to confirm, deliver and follow your order. Every field is needed except the notes. Without this information, we cannot deliver.',
          'The site does not keep this data in a database. It reaches us through the WhatsApp message you send, and we pass it to the carrier for delivery.',
          'We keep it for as long as needed for the order, the guarantee and our legal obligations.',
        ],
      },
      {
        title: 'Your messages',
        text: ['The contact form prepares an email in your mail app. We use what you write only to answer you.'],
      },
      {
        title: 'Storage the site needs',
        text: [
          'Your browser keeps your language, your cart, your current order and your cookie choice. This information makes the site work and is not used for advertising.',
        ],
      },
      {
        title: 'Advertising cookies (Meta)',
        text: [
          'If you accept, the Meta Pixel (Facebook and Instagram) measures how well our ads work and helps adapt them. It receives the pages and products viewed, items added to the cart, the amount and reference of orders, and technical information such as your IP address and browser.',
          'This data is received by Meta and may be processed outside Morocco.',
          'If you refuse, the Pixel is not loaded and the site works the same way. Your choice is kept for 6 months at most. You can change it at any time with the “Manage cookies” link at the bottom of the page.',
        ],
      },
      {
        title: 'Other services',
        text: [
          'Fonts are loaded from Google Fonts, which receives your IP address. WhatsApp applies its own privacy rules to the messages you send there.',
        ],
      },
      {
        title: 'Your rights',
        text: [
          'You can ask to see or correct your data, and object to its use on legitimate grounds. You can refuse its use for marketing at no cost.',
          'Write to {{email}} and describe your request. We may ask you to prove your identity. You can also contact the CNDP, the Moroccan data protection authority.',
        ],
      },
    ],
  },
  'legal-notice': {
    title: 'Legal notice',
    intro: 'Information about the {{brand}} website and the company that runs it.',
    sections: [
      {
        title: 'Publisher',
        list: [
          'Name or company name: {{company}}',
          'Legal form: {{form}}',
          'Share capital: {{capital}}',
          'Address or registered office: {{street}}',
          'Trade register: {{rc}}',
          'ICE (business identifier): {{ice}}',
          'Tax number: {{taxId}}',
          'Phone: {{phone}}',
          'Email: {{email}}',
        ],
      },
      { title: 'Hosting', text: ['{{host}}'] },
      {
        title: 'Texts, photos and videos',
        text: [
          'The {{brand}} name, the texts and the presentation of the site may not be reused without our agreement. Some photos and videos come from Unsplash and Pexels and are used under their free licences. The video footage illustrates copper and leather work.',
        ],
      },
    ],
  },
};
