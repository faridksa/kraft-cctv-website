// LONG TEXT FOR EACH SERVICE PAGE. The key is the service "slug" from content.js.
// about: paragraph. options: [name, explanation]. signs: when a customer needs it.
// tips: advice before buying. faqs: [question, answer]. Leave a list out and that block is hidden.

const serviceDetails = {
  'cctv-camera-installation': {
    about: 'A good CCTV system starts with the plan, not the camera box. We look at how people and vehicles move through your premises, where light is poor and what you actually need to identify, then suggest the number, type and position of cameras.',
    options: [
      ['HD analogue cameras', 'A practical choice for upgrading an older system, because existing coaxial cable can often be reused.'],
      ['IP (network) cameras', 'Sharper detail over network cable, with one cable for power and data and smarter motion alerts.'],
      ['Wi-Fi cameras', 'Useful for homes and small shops where cabling is difficult. They still need power and a steady Wi-Fi signal.'],
      ['NVR / DVR recording', 'A DVR records HD analogue cameras and an NVR records IP cameras. The hard disk is sized for the days you want to keep.'],
      ['Remote viewing', 'Live view and playback on your phone and computer, with your own passwords.'],
      ['Colour night vision and PTZ', 'Colour at night for entrances and parking; pan, tilt and zoom for large open areas.'],
    ],
    signs: ['Entrances, cash counter or parking are not covered', 'Faces or number plates are not clear in your current footage', 'You are moving into a new shop, office or society wing', 'You want to check your premises from your phone'],
    tips: ['Decide what must be recognisable: a face, a number plate or only movement. It changes the camera and lens.', 'Count the days of recording you want before choosing the hard disk.', 'Keep a battery backup so recording continues during a power cut.', 'Societies and workplaces should tell residents and staff that cameras are in use.'],
    faqs: [
      ['How many cameras do I need?', 'It depends on entry points, blind corners and the detail required. We count them with you during the free site survey and show the positions in the quotation.'],
      ['Can you use my existing cable?', 'Often yes for HD analogue cameras, if the cable is in good condition. We test it during the visit before suggesting reuse.'],
      ['Will cameras work during a power cut?', 'Only with a power backup such as a UPS for the cameras, recorder and router. We can include one in the quotation.'],
    ],
  },
  'biometric-attendance-systems': {
    about: 'Attendance machines remove the paper register and stop one person marking for another. We choose the device by staff count, working conditions and how you run payroll, then enrol your people and show you how to take reports.',
    options: [
      ['Fingerprint', 'Quick and economical for most offices and shops.'],
      ['Face recognition', 'Touch-free, and helpful where fingerprints are worn or hands are dirty.'],
      ['RFID card', 'Fast for large numbers. Combine with a finger or face to stop card sharing.'],
      ['Multi-location', 'Bring attendance from several branches into one report.'],
    ],
    signs: ['Registers are filled late or by someone else', 'Salary calculation takes days each month', 'You run shifts, overtime or late marks', 'You have staff at more than one branch'],
    tips: ['Count current staff and expected growth before choosing device capacity.', 'Keep an alternative such as a card or PIN for people whose prints do not read well.', 'Fix your shift and late-mark rules before the software is set up.', 'Tell staff what is recorded and why; biometric data is personal data.'],
    faqs: [
      ['Can I get the report in Excel?', 'Yes, attendance can be exported to Excel for payroll.'],
      ['What happens during a power or internet failure?', 'Most devices keep punches in their own memory. A battery backup keeps the device running; data syncs when the connection returns.'],
      ['Can the same device open the door?', 'Many models can control a door lock too. Tell us if you want attendance and access together.'],
    ],
  },
  'access-control-systems': {
    about: 'Access control decides who can open which door, and keeps a record. It can be a single reader on an office door or several doors and a society gate. We also plan how people get out safely, including during a power failure or an emergency.',
    options: [
      ['Card and PIN readers', 'Simple and economical. A lost card can be switched off without changing locks.'],
      ['Fingerprint and face readers', 'Nothing to carry or share.'],
      ['Magnetic and drop-bolt locks', 'Chosen by door material: glass, wood or metal.'],
      ['Video door phone', 'See and speak to a visitor before opening.'],
    ],
    signs: ['Keys are copied or not returned', 'Server, stock or accounts rooms are open to all', 'You want to know who entered and when', 'You need to see visitors before letting them in'],
    tips: ['An exit button and emergency release are essential on every controlled door.', 'Add a battery backup so the lock behaves correctly in a power cut.', 'Check the door closes properly by itself; a lock cannot secure a door left open.', 'Remove access on the day someone leaves.'],
    faqs: [
      ['What happens to the door in a power cut?', 'It depends on the lock type and backup. We explain it and plan it so that people can always get out.'],
      ['Can it be fitted to a glass door?', 'Yes, with brackets made for glass. We check the door during the survey.'],
      ['Can I add or remove users myself?', 'Yes. We show your administrator how to do it.'],
    ],
  },
  'automatic-doors': {
    about: 'Automatic doors make entry easy for customers, patients and people carrying luggage or goods, and help keep air conditioning inside. The operator is selected by door width, weight and how many people pass each day.',
    options: [
      ['Sliding doors', 'Best for wide, busy entrances; no swing space needed.'],
      ['Swing doors', 'Automation for single or double hinged doors, often where space for sliding is missing.'],
      ['Sensors and push switches', 'Open on approach, or only on a touch where you prefer more control.'],
      ['With access control', 'The door opens only for authorised people during set hours.'],
    ],
    signs: ['Customers struggle with a heavy door', 'Staff carry goods or trolleys through the entrance', 'Cool air escapes because the door stays open', 'You want a step-free, modern entrance'],
    tips: ['Check there is space and a strong support above the opening for the operator.', 'Safety sensors are essential so the door does not close on anyone.', 'Ask how the door is opened by hand if power fails.', 'Plan regular servicing; busy doors wear their rollers and belts.'],
    faqs: [
      ['Can my existing glass door be automated?', 'Sometimes. It depends on the weight, frame and condition. We check it at the site visit.'],
      ['Will it work in a power cut?', 'A battery backup can be added. Without it the door is operated by hand.'],
      ['Do you service existing automatic doors?', 'Send us the make and a short video of the problem on WhatsApp and we will tell you if we can help.'],
    ],
  },
  'cctv-repair-maintenance': {
    about: 'Most CCTV faults come from power supplies, connectors, cable damage, a full or failed hard disk, or changed internet settings. We test step by step to find the actual cause, and tell you the repair cost before replacing parts.',
    options: [
      ['No video on a camera', 'Checking power, connectors, cable and the camera itself.'],
      ['Blurred or noisy picture', 'Lens cleaning, focus, alignment, cable joints and power.'],
      ['Recording problems', 'Hard disk health, settings, date and time, and recorder faults.'],
      ['Mobile viewing stopped', 'Internet, router and app settings, and password recovery where the owner can be verified.'],
    ],
    signs: ['One or more screens show "No video"', 'Night footage is white or very dark', 'The date or time on the recording is wrong', 'Your old installer no longer responds'],
    tips: ['Note when the fault started and what changed, such as painting, civil work or a new router.', 'Do not format the hard disk if you still need footage from it.', 'Keep the recorder in a ventilated, dust-free and locked place.', 'Check once a month that recording is really happening.'],
    faqs: [
      ['Do you repair systems installed by others?', 'Yes. Condition and spare-part availability are checked on site.'],
      ['Will I know the cost before the repair?', 'Yes. We explain the fault and the price before changing parts.'],
      ['Can lost footage be recovered?', 'Not always. Stop using the disk and call us quickly; overwritten footage cannot be brought back.'],
    ],
  },
  'annual-maintenance-contracts': {
    about: 'Many people find out a camera was dead only after an incident. An Annual Maintenance Contract adds planned check-ups, so faults are found early. The number of visits, what is covered and whether parts are included are written in your agreement.',
    options: [
      ['Preventive visits', 'Cleaning, alignment and checking every camera on a schedule.'],
      ['System health check', 'Recording, hard disk, power supply, backup and mobile viewing.'],
      ['Fault support', 'Priority attention for AMC customers when something stops working.'],
      ['Service record', 'A note of what was checked and repaired, useful for committees and management.'],
    ],
    signs: ['Your society or office depends on the footage', 'You have many cameras and nobody checks them', 'The system is out of manufacturer warranty', 'You want a planned yearly cost instead of surprises'],
    tips: ['Compare what each quotation covers: visits, labour, spare parts and response.', 'Give one person the job of checking cameras between visits.', 'Share the equipment list and passwords safely with the owner, not only with a vendor.', 'Ask for a written report after each visit.'],
    faqs: [
      ['What does the AMC cost?', 'It depends on the number of cameras and recorders, the site and the cover you choose. We give a written quotation after seeing the system.'],
      ['Are spare parts included?', 'Cover differs between plans. Your agreement lists what is included and what is charged extra.'],
      ['Can you take over a system installed by someone else?', 'Yes, after an inspection to record its present condition.'],
    ],
  },
  'commercial-industrial-security': {
    about: 'Larger premises need cameras, access control, cabling and networking planned together. We prepare a layout that shows what each device covers, so management can approve it, and we can install in phases to avoid stopping your work.',
    options: [
      ['Perimeter and yard', 'Outdoor-rated cameras for boundary walls, gates and loading areas.'],
      ['Inside the building', 'Coverage for stock racks, production lines, passages and cash areas.'],
      ['Network and storage', 'Network switches, structured cabling and recording sized for the whole site.'],
      ['Control room', 'Display screens and user rights for your security staff.'],
    ],
    signs: ['Stock differences or disputes at loading points', 'Several floors or buildings with separate systems', 'Long boundary walls with dark corners', 'You need entry records for staff, visitors and contractors'],
    tips: ['List your highest-risk areas first; they decide the design.', 'Check lighting at night, not only in the daytime.', 'Dust, heat and rain need equipment rated for them.', 'Keep the recorder and network cabinet locked and backed up.'],
    faqs: [
      ['Can installation be done without stopping work?', 'Usually yes. We agree the areas and timings with you and work in phases.'],
      ['Can you connect several sites?', 'Yes, each site with internet can be viewed by authorised users from one phone or computer.'],
      ['Do we get a layout document?', 'Yes, the proposed camera positions and equipment are listed before work starts.'],
    ],
  },
  'smart-homes': {
    about: 'A smart home is useful when it is simple. We choose devices that work together, so you can see who is at the door, check your cameras and manage entry from your phone.',
    options: [
      ['Video door phone', 'See and speak to visitors, at home or away.'],
      ['Cameras', 'Check rooms, entrance and parking from your phone.'],
      ['Biometric lock', 'Enter with a fingerprint, face or card.'],
    ],
    faqs: [
      ['Will everything work in one app?', 'It depends on the devices chosen. Tell us what you want and we suggest equipment that works together.'],
      ['Do I need internet?', 'Yes, for viewing and control from outside your home.'],
    ],
  },
  'it-infrastructure': {
    about: 'Cameras, recorders, billing and office work all depend on the network. We plan Wi-Fi coverage and cabling, and supply the equipment you need.',
    options: [
      ['Wi-Fi', 'Coverage planned for your floor area and number of users.'],
      ['Printers and computers', 'Network printers and refurbished laptops or desktops.'],
      ['Digital signage', 'Screens for menus, offers and notices.'],
    ],
    faqs: [
      ['Do refurbished computers carry a warranty?', 'The warranty and its period are written on your quotation.'],
    ],
  },
  'fire-alarm-system': {
    about: 'A fire alarm system notices smoke or heat and warns people early. The right detector depends on the room: a kitchen and a server room need different choices.',
    options: [
      ['Smoke detectors', 'For offices, passages, bedrooms and stores.'],
      ['Heat detectors', 'Where steam or cooking would trouble a smoke detector.'],
      ['Alarm panel', 'Shows which area raised the alarm.'],
      ['Call points and sounders', 'Anyone can raise the alarm, and everyone can hear it.'],
    ],
    faqs: [
      ['Is it the same as firefighting equipment?', 'No. A fire alarm warns people. Extinguishers and sprinklers are separate.'],
      ['Does it need maintenance?', 'Yes. Detectors should be cleaned and tested regularly.'],
    ],
  },
  'pos-systems': {
    about: 'A point of sale system records every sale and keeps stock figures up to date, so the day\'s totals are ready without manual books.',
    options: [
      ['Billing', 'Quick bills with a record of every sale.'],
      ['Inventory', 'Know what is in stock and what to reorder.'],
      ['Sales management', 'Reports by day, item or staff.'],
    ],
    faqs: [
      ['Will it suit a small shop?', 'Yes. The set-up is planned around your counters and the number of items you sell.'],
    ],
  },
  'server-rack': {
    about: 'Loose equipment and tangled cables cause faults and make repairs slow. A rack gives everything a fixed, labelled place.',
    options: [
      ['Wall-mounted racks', 'For small offices and recorder cabinets.'],
      ['Floor-standing racks', 'For server rooms and larger sites.'],
      ['Cable management', 'Labelled runs that are easy to trace.'],
    ],
    faqs: [
      ['Can you tidy an existing rack?', 'Usually yes. We check it during a site visit.'],
    ],
  },
  'smart-building-intercom': {
    about: 'One intercom network lets the security desk reach any unit, and lets management send a message to the whole building.',
    options: [
      ['Intercom', 'Calls between the security desk and each unit.'],
      ['Paging', 'Reach a floor or area quickly.'],
      ['Announcements', 'One message to the whole building.'],
    ],
    faqs: [
      ['Can it be added to an existing building?', 'Usually yes. We check the cable routes during the site visit.'],
    ],
  },
  'walkie-talkie': {
    about: 'Two-way radios work at the press of a button. Range depends on the model, the building and the surroundings, so we check how you will use them.',
    options: [
      ['Security teams', 'Gate, patrol and control room stay in touch.'],
      ['Operations', 'Hotels, warehouses and event staff coordinate quickly.'],
    ],
    faqs: [
      ['How far will they work?', 'It depends on the model and on walls and floors in the way. We advise after knowing your site.'],
      ['Is a licence needed?', 'Some frequencies and power levels need government permission in India. We tell you what applies to the model.'],
    ],
  },
  'video-door-phone': {
    about: 'A video door phone lets you check a visitor from inside. It can also release an electric lock.',
    options: [
      ['Single home', 'One outdoor unit and one indoor screen.'],
      ['Several screens', 'Extra screens for other rooms or floors.'],
      ['With lock', 'Open the door from the screen.'],
    ],
    faqs: [
      ['Can I answer from my phone?', 'On Wi-Fi models, yes. Tell us if you want this.'],
    ],
  },
  'outdoor-door-station': {
    about: 'The door station is the part visitors see. It needs a clear camera, night vision and a mounting that stands up to weather.',
    options: [
      ['Camera', '2 MP to 5 MP HD with a 120 degree view.'],
      ['Night vision', 'Infrared lets you see the visitor after dark.'],
      ['Access', 'Works with a security door and an electric lock.'],
    ],
    faqs: [
      ['Can it be fitted outdoors?', 'Yes, with a position and cover suited to rain and sun.'],
    ],
  },
};

export default serviceDetails;
