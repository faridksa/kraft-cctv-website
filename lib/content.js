// ALL TEXT OF THE WEBSITE. Edit this file on GitHub (pencil icon), press "Commit changes", and Vercel updates the site.
// Project photos are NOT listed here: just upload them to public/images/projects/ (see README).
// Nothing in here is invented proof: no review, client count or year is claimed.

const content = {
  business: {
    name: 'KRAFT Enterprises',
    legalName: 'KRAFT Enterprises',
    tagline: 'Security • Safety • Trust',
    phone: '+91 98691 85102',
    whatsapp: '919869185102',
    email: 'kraft.surveillance@gmail.com', // shown on the website; leave empty to hide
    enquiryEmail: 'kraft.surveillance@gmail.com', // form enquiries are emailed here; empty = WhatsApp only
    address: 'Mira Road, Thane, Maharashtra',
    areasLine: 'Mira Road | Bhayandar | Dahisar | Borivali | North Mumbai',
    hours: 'Monday to Saturday, 10:00 am to 7:00 pm',
    mapQuery: 'Mira Road East, Maharashtra',
    siteUrl: 'https://www.kraftsurveillance.com',
    social: { facebook: '', instagram: '', youtube: '', linkedin: '' },
  },

  hero: {
    kicker: 'Surveillance & Security Solutions',
    line1: 'CCTV & Security Systems',
    highlight: 'Installed Right.',
    line2: '',
    text: 'Cameras, biometric attendance, access control and automatic doors for homes and businesses, with repair and AMC support from a local team.',
    image: '/images/hero.jpg',
    points: ['Free site survey', 'Written quotation', 'Mobile viewing set-up'],
  },

  services: [
    {
      slug: 'cctv-camera-installation',
      title: 'CCTV Systems',
      short: 'HD / IP cameras, NVR / DVR, remote viewing and mobile access.',
      icon: 'camera',
      image: '/images/cctv.jpg',
      intro: 'We plan camera positions around how your site is really used, so entrances, cash points, parking and passages are covered without blind spots.',
      features: ['HD analogue (up to 5 MP) and IP cameras', 'NVR / DVR recorders with hard disk sizing', 'Remote viewing and mobile access', 'Dome, bullet, PTZ and colour night-vision options', 'Concealed and labelled cabling'],
      idealFor: ['Housing societies', 'Shops and showrooms', 'Offices', 'Schools'],
    },
    {
      slug: 'biometric-attendance-systems',
      title: 'Biometric Systems',
      short: 'Attendance and access control by fingerprint, face or card.',
      icon: 'fingerprint',
      image: '/images/biometric.jpg',
      intro: 'Replace registers and buddy punching with fingerprint, face or card attendance, and export clean reports for payroll.',
      features: ['Fingerprint, face and RFID card devices', 'Shift, late-mark and overtime reporting', 'Export to Excel for payroll', 'Multi-location set-up', 'Staff enrolment and training'],
      idealFor: ['Offices', 'Factories', 'Schools', 'Restaurants'],
    },
    {
      slug: 'access-control-systems',
      title: 'Access Control',
      short: 'Door locks, RFID cards and smart access solutions.',
      icon: 'lock',
      image: '/images/access.jpg',
      intro: 'Control which doors open for whom, and keep a record. From one office door to a society gate, with video door phones where visitors need to be seen first.',
      features: ['RFID card, PIN, fingerprint and face readers', 'Electromagnetic and drop-bolt locks', 'Video door phones and intercom', 'Exit buttons and emergency release', 'Entry logs and user management'],
      idealFor: ['Offices and server rooms', 'Residential societies', 'Clinics', 'Warehouses'],
    },
    {
      slug: 'automatic-doors',
      title: 'Automatic Doors',
      short: 'Sliding doors, swing doors and access automation.',
      icon: 'door',
      image: '/images/doors.jpg',
      intro: 'Automatic sliding and swing doors give customers a smooth entrance and can work with your access control.',
      features: ['Sliding and swing door operators', 'Motion and safety sensors', 'Integration with access control', 'Manual override and backup options', 'Servicing and spare parts'],
      idealFor: ['Showrooms', 'Hotels', 'Hospitals', 'Corporate lobbies'],
    },
    {
      slug: 'smart-homes',
      title: 'Smart Homes Integrated',
      short: 'Video door phones, cameras and biometrics on your phone, in one app.',
      icon: 'home',
      image: '/images/smart-home.jpg',
      smallImage: true, // low-resolution photo: not stretched on the service page
      intro: 'Bring your video door phone, security cameras and biometric lock together, and manage them from your mobile phone.',
      features: ['Video door phones', 'Security cameras', 'Biometric systems', 'Mobile app control', 'Set-up and handover demo'],
      idealFor: ['Flats', 'Bungalows', 'Residential complexes'],
    },
    {
      slug: 'cctv-repair-maintenance',
      title: 'Service & Support',
      short: 'Installation, repairs and troubleshooting.',
      icon: 'tools',
      image: '/images/repair.jpg',
      intro: 'We repair systems installed by us or by others: dead cameras, noisy pictures, recorder faults, cable and power problems.',
      features: ['Fault diagnosis on site', 'Camera, cable, power supply and connector replacement', 'Hard disk and recorder repair or upgrade', 'Remote viewing restoration', 'Cleaning and realignment'],
      idealFor: ['Any existing CCTV system'],
    },
    {
      slug: 'fire-alarm-system',
      title: 'Fire Alarm System',
      short: 'Smoke and heat detectors, alarm panels and emergency alerts.',
      icon: 'flame',
      image: '/images/fire-alarm.jpg',
      smallImage: true, // low-resolution photo: not stretched on the service page
      intro: 'An early warning gives people time to get out. We supply and set up detectors, call points and alarm panels to suit your premises.',
      features: ['Smoke detectors', 'Heat detectors', 'Alarm panels', 'Manual call points and sounders', 'Emergency alerts'],
      idealFor: ['Residential societies', 'Offices', 'Shops', 'Factories', 'Warehouses'],
    },
    {
      slug: 'annual-maintenance-contracts',
      title: 'Annual Maintenance Contracts',
      short: 'Keep your systems running 24/7 with planned maintenance.',
      icon: 'shield',
      image: '/images/amc.jpg',
      intro: 'An AMC keeps cameras recording when you need the footage: planned visits, health checks and priority support.',
      features: ['Scheduled preventive maintenance visits', 'Recording and storage health checks', 'Camera cleaning and alignment', 'Priority response for faults', 'Service record for your committee or management'],
      idealFor: ['Housing societies', 'Offices', 'Schools', 'Retail chains'],
    },
    {
      slug: 'commercial-industrial-security',
      title: 'Integrated Security & Commercial Automation',
      short: 'Networking and automation for restaurants, shopping centres, call centres and offices.',
      icon: 'factory',
      image: '/images/industrial.jpg',
      intro: 'For warehouses, factories and multi-floor premises we design surveillance, access and networking together, with a documented layout.',
      features: ['Site survey and camera layout plan', 'IP camera networks and structured cabling', 'Long-range and outdoor rated equipment', 'Central monitoring room set-up', 'Phased installation to avoid downtime'],
      idealFor: ['Restaurants', 'Shopping centres', 'Call centres', 'Offices', 'Factories'],
    },
    {
      slug: 'pos-systems',
      title: 'POS (Point of Sale) System',
      short: 'Billing, inventory and sales management.',
      icon: 'receipt',
      image: '/images/pos.jpg',
      smallImage: true, // low-resolution photo: not stretched on the service page
      intro: 'Bill faster and know what is in stock. We set up the point of sale equipment and software for your counter.',
      features: ['Billing', 'Inventory management', 'Sales management', 'POS machines and receipt printers', 'Staff training'],
      idealFor: ['Shops', 'Restaurants', 'Showrooms', 'Shopping centres'],
    },
    {
      slug: 'server-rack',
      title: 'Server Rack',
      short: 'Secure and organised server infrastructure.',
      icon: 'server',
      image: '/images/server-rack.jpg',
      smallImage: true, // low-resolution photo: not stretched on the service page
      intro: 'A tidy, locked rack keeps servers, recorders and network equipment safe, cool and easy to service.',
      features: ['Server and network racks', 'Structured and labelled cabling', 'Patch panels and switch mounting', 'Power distribution and backup', 'Locking and ventilation'],
      idealFor: ['Offices', 'Call centres', 'Schools', 'Commercial buildings'],
    },
    {
      slug: 'smart-building-intercom',
      title: 'Smart Building Intercom System',
      short: 'Building-wide communication: intercom, paging and announcements.',
      icon: 'intercom',
      image: '/images/building-intercom.jpg',
      smallImage: true, // low-resolution photo: not stretched on the service page
      intro: 'Connect the whole building, so the security desk and residents or staff can call each other and hear announcements.',
      features: ['Intercom between units and the security desk', 'Paging', 'Announcements', 'Indoor stations', 'Cabling, set-up and user training'],
      idealFor: ['Residential societies', 'Office buildings', 'Commercial complexes'],
    },
    {
      slug: 'walkie-talkie',
      title: 'Walkie-Talkie',
      short: 'Reliable two-way communication for your team.',
      icon: 'radio',
      image: '/images/walkie-talkie.jpg',
      smallImage: true, // low-resolution photo: not stretched on the service page
      intro: 'Give guards and staff an instant way to reach each other without dialling.',
      features: ['Handheld two-way radios', 'Chargers and spare batteries', 'Earpieces and accessories', 'Channel set-up', 'Usage guidance for your team'],
      idealFor: ['Security teams', 'Hotels', 'Warehouses', 'Residential societies', 'Events'],
    },
    {
      slug: 'video-door-phone',
      title: 'Video Door Phone',
      short: 'See, talk and control your entrance.',
      icon: 'monitor',
      image: '/images/video-door-phone.jpg',
      smallImage: true, // low-resolution photo: not stretched on the service page
      intro: 'See who is at the door and speak to them before you open it.',
      features: ['Outdoor camera unit with call button', 'Indoor screen', 'Two-way talk', 'Electric lock control', 'Mobile viewing on supported models'],
      idealFor: ['Flats', 'Bungalows', 'Offices', 'Clinics'],
    },
    {
      slug: 'it-infrastructure',
      title: 'IT Infrastructure',
      short: 'Wi-Fi, network printers, refurbished computers and digital signage.',
      icon: 'network',
      image: '/images/it.jpg',
      smallImage: true, // low-resolution photo: not stretched on the service page
      intro: 'A dependable network keeps your office and your security system working. We supply and set up the IT equipment around them.',
      features: ['Wi-Fi solutions', 'Network printers', 'Refurbished laptops and computers', 'Digital signage displays', 'Network cabling and configuration'],
      idealFor: ['Offices', 'Shops', 'Schools', 'Call centres'],
    },
    {
      slug: 'outdoor-door-station',
      title: 'Outdoor Door Station',
      short: '2 MP to 5 MP HD with 120 degree IR night vision, security door and access station.',
      icon: 'intercom',
      image: '/images/intercom.jpg',
      smallImage: true, // low-resolution photo: not stretched on the service page
      intro: 'A weather-ready station at the gate or building entrance, so visitors can call and be seen clearly, day or night.',
      features: ['2 MP to 5 MP HD camera', '120 degree wide view', 'IR night vision', 'Security door and access station', 'Cabling and set-up'],
      idealFor: ['Residential societies', 'Office buildings', 'Gated premises'],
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
    { title: 'Quality Products', text: 'From trusted brands', icon: 'shield' },
    { title: 'Expert Installation', text: 'By an experienced team', icon: 'team' },
    { title: 'Prompt Support', text: 'When you need us', icon: 'headset' },
    { title: 'Competitive Pricing', text: 'Best value for your investment', icon: 'rupee' },
    { title: 'Long-Term Partnership', text: 'Your security is our priority', icon: 'handshake' },
  ],

  // Show only brands the business actually supplies or services. Empty the list to hide the section.
  brands: [
    { name: 'CP PLUS', logo: '/images/brands/cp-plus.jpg' },
    { name: 'Active Pixel', logo: '/images/brands/active-pixel.jpg' },
    { name: 'ZKTeco', logo: '/images/brands/zkteco.jpg' },
    { name: 'Nexvue', logo: '/images/brands/nexvue.jpg' },
    { name: 'Hikvision', logo: '/images/brands/hikvision.jpg' },
    { name: 'Dahua', logo: '/images/brands/dahua.jpg' },
  ],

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
