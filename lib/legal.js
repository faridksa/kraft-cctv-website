// Legal pages. They are written for a local installation business in India; have a lawyer review them before relying
// on them, and update the business details in lib/content.js (they are filled in automatically).
export const LEGAL_LINKS = [
  ['privacy-policy', 'Privacy Policy'],
  ['terms-and-conditions', 'Terms & Conditions'],
  ['warranty-and-amc', 'Warranty & AMC'],
  ['refund-and-cancellation', 'Refund & Cancellation'],
  ['cookie-policy', 'Cookie Policy'],
  ['disclaimer', 'Disclaimer'],
];

export const LEGAL_UPDATED = 'December 2026';

export function legalPage(slug, b) {
  const who = `${b.legalName} (“${b.name}”, “we”, “us”)`;
  const reach = `Phone: ${b.phone}${b.email ? `, email: ${b.email}` : ''}, address: ${b.address}.`;
  const pages = {
    'privacy-policy': {
      title: 'Privacy Policy',
      sections: [
        ['Who we are', [`This website is run by ${who}. ${reach}`]],
        ['What we collect', ['When you send the enquiry form, the details you type (name, phone number, service, area and message) are sent to us by email, through the form delivery service FormSubmit, and as a WhatsApp message that you send. The website itself does not store them.', 'Our hosting provider records basic technical logs, such as IP address and browser type, to keep the site secure.']],
        ['Why we use it', ['To reply to your enquiry, arrange a site survey, prepare a quotation and provide service. We do not sell your personal data.']],
        ['Sharing', ['Only with people who need it to do the work (our staff and technicians), with service providers that host the website, or where the law requires it.', 'If you contact us on WhatsApp, or view the map on our contact page, WhatsApp and Google apply their own privacy policies.']],
        ['How long we keep it', ['As long as needed for your enquiry or service relationship, and as required for accounting and legal records.']],
        ['Your rights', ['Under the Digital Personal Data Protection Act, 2023 you may ask to see, correct or erase your data, withdraw consent, or raise a grievance. Contact us using the details above.']],
        ['CCTV footage at your premises', ['Footage recorded by systems we install belongs to you. We access it only with your permission, for installation or support. You are responsible for informing people that CCTV is in use and for using footage lawfully.']],
      ],
    },
    'terms-and-conditions': {
      title: 'Terms & Conditions',
      sections: [
        ['Agreement', [`By using this website or asking ${who} for a quotation or service, you accept these terms. The written quotation or invoice for a job takes priority if it says something different.`]],
        ['Quotations', ['A quotation is based on the site details known at the time and stays valid for the period written on it. Extra cabling, civil or electrical work found later is charged only after you agree.']],
        ['Payment', ['Payment terms are written on the quotation. Goods remain our property until paid for in full.']],
        ['Your responsibilities', ['Give safe access to the site, stable power and, for remote viewing, a working internet connection. Obtain any society, landlord or authority permission needed.', 'Use surveillance and attendance systems lawfully and respect the privacy of others.']],
        ['Limits', ['A security system reduces risk but cannot prevent every incident. To the extent the law allows, our liability for a job is limited to the amount you paid us for it.']],
        ['Law', ['These terms are governed by the laws of India. Courts in Thane / Mumbai have jurisdiction.']],
      ],
    },
    'warranty-and-amc': {
      title: 'Warranty & Annual Maintenance',
      sections: [
        ['Product warranty', ['Cameras, recorders, biometric devices and other equipment carry the manufacturer’s warranty. The period and conditions are written on your invoice or the product warranty card.']],
        ['Installation workmanship', ['Any workmanship warranty and its period are written on your quotation or invoice.']],
        ['Not covered', ['Damage from power surges, water, fire, physical impact, tampering, rodents, or work done by others.']],
        ['Annual Maintenance Contract', ['An AMC is a separate written agreement. It states the visits, response time, what is included and what is charged extra, such as spare parts.']],
        ['Raising a complaint', [reach]],
      ],
    },
    'refund-and-cancellation': {
      title: 'Refund & Cancellation Policy',
      sections: [
        ['Site survey', ['A free site survey can be cancelled or rescheduled at any time. Please tell us in advance.']],
        ['Cancelling an order', ['You may cancel before equipment is purchased or installation begins. Costs already incurred for your order may be deducted from any advance.']],
        ['Installed or customised items', ['Installed, opened or specially ordered equipment cannot be returned for a refund. Faulty products are handled under warranty.']],
        ['How refunds are paid', ['Approved refunds are paid by the original method or bank transfer, normally within 7 to 10 working days.']],
        ['Contact', [reach]],
      ],
    },
    'cookie-policy': {
      title: 'Cookie Policy',
      sections: [
        ['What this site uses', ['This website does not set advertising or tracking cookies.']],
        ['Third parties', ['The Google Map shown on some pages may set Google’s own cookies. Links to WhatsApp or social networks are governed by those services.']],
        ['Your control', ['You can block or delete cookies in your browser settings.']],
      ],
    },
    disclaimer: {
      title: 'Disclaimer',
      sections: [
        ['General information', ['Content on this website is for general information and may change without notice. It is not a guarantee of availability, price or performance.']],
        ['Brands', ['Product and brand names belong to their owners and are mentioned to describe the equipment we supply or service.']],
        ['Images', ['Some photographs are illustrative and do not show a particular customer site.']],
        // Required by these three photo licences while the photos are in use; remove a line once its photo is replaced.
        ['Photo credits', [
          'Recorder photo: Smart Home Perfected, CC BY 2.0, Wikimedia Commons (resized).',
          'Attendance terminal photo: DarienLizard, CC BY-SA 4.0, Wikimedia Commons (resized).',
          'Automatic door photo: Dietmar Rabich, CC BY-SA 4.0, Wikimedia Commons (resized).',
        ]],
        ['External links', ['We are not responsible for the content of other websites we link to.']],
      ],
    },
  };
  return pages[slug] || null;
}
