// ALL TEXT OF THE WEBSITE. Edit this file on GitHub (pencil icon), press "Commit changes", and Vercel updates the site.
// Project photos are NOT listed here: just upload them to public/images/projects/ (see README).
// Nothing in here is invented proof: no review, client count or year is claimed.

const content = {
  business: {
    name: 'KRAFT CCTV',
    legalName: 'KRAFT Enterprises',
    tagline: 'Security • Safety • Trust',
    phone: '+91 97690 07117',
    whatsapp: '919769007117',
    email: '', // shown on the website; leave empty to hide
    enquiryEmail: '', // form enquiries are emailed here; empty = WhatsApp only
    address: 'Mira Road, Thane, Maharashtra',
    areasLine: 'Mira Road | Bhayandar | Dahisar | Borivali | North Mumbai',
    hours: 'Monday to Saturday, 10:00 am to 7:00 pm',
    mapQuery: 'Mira Road East, Maharashtra',
    siteUrl: 'https://www.example.com',
    social: { facebook: '', instagram: '', youtube: '', linkedin: '' },
  },

  hero: {
    kicker: 'Surveillance & Security Solutions',
    line1: 'Your Trusted Partner for',
    highlight: 'CCTV & Security',
    line2: 'Solutions',
    text: 'We design, supply, install and support security systems that keep your people, property and assets safe, across Mira Road, Bhayandar and North Mumbai.',
    image: '/images/hero.jpg',
    points: ['Free site survey', 'Written quotation', 'Mobile viewing set-up'],
  },

  services: [
    {
      slug: 'cctv-camera-installation',
      title: 'CCTV Camera Installation',
      short: 'HD, IP and wireless cameras with neat cabling and clear coverage.',
      icon: 'camera',
      image: '/images/cctv.jpg',
      intro: 'We plan camera positions around how your site is really used, so entrances, cash points, parking and passages are covered without blind spots.',
      features: ['HD analogue (up to 5 MP) and IP cameras', 'Wi-Fi cameras where cabling is not possible', 'Dome, bullet, PTZ and colour night-vision options', 'Concealed and labelled cabling', 'Mobile app set-up and handover demo'],
      idealFor: ['Housing societies', 'Shops and showrooms', 'Offices', 'Schools'],
    },
    {
      slug: 'dvr-nvr-remote-monitoring',
      title: 'DVR, NVR & Remote Monitoring',
      short: 'Recorder set-up, storage planning and secure viewing on your phone.',
      icon: 'recorder',
      image: '/images/nvr.jpg',
      intro: 'A camera is only as useful as its recording. We size storage for the days you need, secure the recorder and set up viewing on your phone and computer.',
      features: ['DVR and NVR installation and configuration', 'Hard disk sizing for your retention period', 'Remote viewing on mobile and desktop', 'Motion alerts and user access levels', 'Password and network hardening'],
      idealFor: ['Business owners with several sites', 'Society committees', 'Retail chains'],
    },
    {
      slug: 'biometric-attendance-systems',
      title: 'Biometric Attendance Systems',
      short: 'Fingerprint, face and card attendance with reports for payroll.',
      icon: 'fingerprint',
      image: '/images/biometric.jpg',
      intro: 'Replace registers and buddy punching with fingerprint, face or card attendance, and export clean reports for payroll.',
      features: ['Fingerprint, face and RFID card devices', 'Shift, late-mark and overtime reporting', 'Export to Excel for payroll', 'Multi-location set-up', 'Staff enrolment and training'],
      idealFor: ['Offices', 'Factories', 'Schools', 'Restaurants'],
    },
    {
      slug: 'access-control-systems',
      title: 'Access Control Systems',
      short: 'Decide who enters, with cards, PIN, fingerprint and video entry.',
      icon: 'lock',
      image: '/images/access.jpg',
      intro: 'Control which doors open for whom, and keep a record. From one office door to a society gate, with video door phones where visitors need to be seen first.',
      features: ['RFID card, PIN, fingerprint and face readers', 'Electromagnetic and drop-bolt locks', 'Video door phones and intercom', 'Exit buttons and emergency release', 'Entry logs and user management'],
      idealFor: ['Offices and server rooms', 'Residential societies', 'Clinics', 'Warehouses'],
    },
    {
      slug: 'automatic-doors',
      title: 'Automatic Doors',
      short: 'Sliding and swing door automation with safety sensors.',
      icon: 'door',
      image: '/images/doors.jpg',
      intro: 'Automatic sliding and swing doors give customers a smooth entrance and can work with your access control.',
      features: ['Sliding and swing door operators', 'Motion and safety sensors', 'Integration with access control', 'Manual override and backup options', 'Servicing and spare parts'],
      idealFor: ['Showrooms', 'Hotels', 'Hospitals', 'Corporate lobbies'],
    },
    {
      slug: 'cctv-repair-maintenance',
      title: 'CCTV Repair & Maintenance',
      short: 'No video, blurry image or failed recording? We fix existing systems.',
      icon: 'tools',
      image: '/images/repair.jpg',
      intro: 'We repair systems installed by us or by others: dead cameras, noisy pictures, recorder faults, cable and power problems.',
      features: ['Fault diagnosis on site', 'Camera, cable, power supply and connector replacement', 'Hard disk and recorder repair or upgrade', 'Remote viewing restoration', 'Cleaning and realignment'],
      idealFor: ['Any existing CCTV system'],
    },
    {
      slug: 'annual-maintenance-contracts',
      title: 'Annual Maintenance Contracts (AMC)',
      short: 'Scheduled checks and priority support to keep systems running.',
      icon: 'shield',
      image: '/images/amc.jpg',
      intro: 'An AMC keeps cameras recording when you need the footage: planned visits, health checks and priority support.',
      features: ['Scheduled preventive maintenance visits', 'Recording and storage health checks', 'Camera cleaning and alignment', 'Priority response for faults', 'Service record for your committee or management'],
      idealFor: ['Housing societies', 'Offices', 'Schools', 'Retail chains'],
    },
    {
      slug: 'commercial-industrial-security',
      title: 'Commercial & Industrial Security',
      short: 'Site-wide surveillance and access design for larger premises.',
      icon: 'factory',
      image: '/images/industrial.jpg',
      intro: 'For warehouses, factories and multi-floor premises we design surveillance, access and networking together, with a documented layout.',
      features: ['Site survey and camera layout plan', 'IP camera networks and structured cabling', 'Long-range and outdoor rated equipment', 'Central monitoring room set-up', 'Phased installation to avoid downtime'],
      idealFor: ['Warehouses', 'Factories', 'Commercial complexes', 'Hotels'],
    },
  ],

  technologies: [
    { title: 'HD CCTV', text: 'Cost-effective upgrade over existing coaxial wiring.' },
    { title: 'IP Cameras', text: 'Sharper detail over network cable, with smart alerts.' },
    { title: 'Wireless', text: 'For homes and small shops where cabling is difficult.' },
    { title: 'DVR / NVR', text: 'Reliable recording with the storage days you need.' },
    { title: 'Biometrics', text: 'Fingerprint, face and card for attendance and doors.' },
    { title: 'Video Door Phone', text: 'See and speak to visitors before opening.' },
  ],

  process: [
    { title: 'Free site survey', text: 'We visit, understand your concerns and note the risk points.' },
    { title: 'Design & quotation', text: 'You get a camera layout, equipment list and a written price.' },
    { title: 'Neat installation', text: 'Trained technicians mount, cable and label with minimum disturbance.' },
    { title: 'Configuration & demo', text: 'Recording, mobile viewing and user access are set up and shown to you.' },
    { title: 'Support & AMC', text: 'Repairs, maintenance visits and help whenever you need it.' },
  ],

  industries: [
    { title: 'Residential Societies', image: '/images/society.jpg' },
    { title: 'Offices', image: '/images/office.jpg' },
    { title: 'Shops & Retail Chains', image: '/images/retail.jpg' },
    { title: 'Restaurants', image: '/images/restaurant.jpg' },
    { title: 'Hotels', image: '/images/hotel.jpg' },
    { title: 'Schools', image: '/images/school.jpg' },
    { title: 'Warehouses', image: '/images/warehouse.jpg' },
    { title: 'Commercial Establishments', image: '/images/industrial.jpg' },
  ],

  whyUs: [
    { title: 'Quality Products', text: 'Genuine equipment with manufacturer warranty', icon: 'shield' },
    { title: 'Expert Installation', text: 'Neat, safe and tested work', icon: 'team' },
    { title: 'Prompt Support', text: 'Local team when you need us', icon: 'headset' },
    { title: 'Clear Pricing', text: 'Written quotation before any work', icon: 'rupee' },
    { title: 'Long-Term Partnership', text: 'Maintenance and upgrades over the years', icon: 'handshake' },
  ],

  // Show only brands the business actually supplies or services. Empty the list to hide the section.
  brands: ['CP PLUS', 'Hikvision', 'Dahua', 'ZKTeco'],

  // Add only real reviews, with the customer's permission. The section stays hidden while this is empty.
  testimonials: [],

  areas: [
    { slug: 'mira-road', name: 'Mira Road', text: 'Our home base. Quick site visits for societies, shops and offices across Mira Road East and West.' },
    { slug: 'bhayandar', name: 'Bhayandar', text: 'CCTV, biometric and access control for homes, shops and industrial units in Bhayandar East and West.' },
    { slug: 'dahisar', name: 'Dahisar', text: 'Installation and maintenance for societies, retail and offices in Dahisar.' },
    { slug: 'borivali', name: 'Borivali', text: 'Surveillance and attendance solutions for offices, schools and showrooms in Borivali.' },
    { slug: 'north-mumbai', name: 'North Mumbai', text: 'Commercial and residential security projects across North Mumbai and nearby areas.' },
  ],

  faqs: [
    { q: 'Is the site survey really free?', a: 'Yes. We visit within our service areas, understand your needs and give a written quotation. There is no obligation to buy.' },
    { q: 'Can I watch my cameras on my mobile?', a: 'Yes. With an internet connection at your site we set up viewing on your phone and show you how to use it.' },
    { q: 'How many days of recording will I get?', a: 'It depends on the number of cameras, picture quality and hard disk size. We size the disk for the days you ask for.' },
    { q: 'Do you repair systems installed by someone else?', a: 'Yes. We diagnose and repair most existing CCTV, biometric and access control systems.' },
    { q: 'Do you offer annual maintenance?', a: 'Yes. An AMC includes planned visits and priority support. The scope is written in your contract.' },
    { q: 'What warranty do products carry?', a: 'Products carry the manufacturer’s warranty. The period and what it covers are written on your quotation or invoice.' },
  ],

  about: {
    heading: 'A security solutions company, not just a camera shop',
    paragraphs: [
      'KRAFT Enterprises designs, installs and supports surveillance and security systems for homes and businesses in Mira Road, Bhayandar, Dahisar, Borivali and North Mumbai.',
      'We start with your site and your worry, not with a product. Then we recommend the equipment that solves it, install it neatly, show you how to use it and stay available for support.',
    ],
    values: ['Honest advice', 'Neat workmanship', 'Clear written quotations', 'Responsive after-sales support'],
    image: '/images/office.jpg',
  },
};

export default content;
