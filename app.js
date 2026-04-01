// ================================================================
// CONFIGURATION
// ================================================================
const SHEETS_WEBHOOK_URL = 'PASTE_YOUR_URL_HERE';

// ================================================================
// QUESTIONNAIRE DATA
// ================================================================

const SCHOOL_ROAD_SECTIONS = [
  {
    id: 'location',
    title: 'Survey Location Details',
    icon: '📍',
    iconClass: 'blue',
    desc: 'Enter location and coordinate details',
    type: 'location',
    maxScore: 0,
  },
  {
    id: 'speed',
    title: 'Speed Management & Traffic Calming',
    icon: '🚦',
    iconClass: 'red',
    desc: 'Assess speed control measures and traffic behaviour',
    type: 'questions',
    maxScore: 19,
    questions: [
      {
        id: 'q6', num: 6,
        text: 'Have you seen a "School Zone" or reduced speed limit sign (e.g. 25 km/h) on this road?',
        type: 'radio',
        options: [
          { label: 'Yes — sign is present and drivers visibly slow down', score: 2 },
          { label: 'Yes — sign exists but is routinely ignored', score: 1 },
          { label: 'No speed limit or school zone sign visible', score: 0 },
        ]
      },
      {
        id: 'q7', num: 7,
        text: 'Is there a transition zone with warning signs approaching the school from a distance?',
        type: 'radio',
        options: [
          { label: 'Yes — clearly marked zone with advance signs', score: 2 },
          { label: 'Partial — one or two signs but no full zone', score: 1 },
          { label: 'No — road looks exactly the same right up to the gate', score: 0 },
        ]
      },
      {
        id: 'q8', num: 8,
        text: 'Is there a speed bump, raised crossing, rumble strip, or any other physical measure near your school gate?',
        type: 'radio',
        options: [
          { label: 'Yes — and it noticeably slows vehicles', score: 1 },
          { label: 'Yes — but vehicles barely slow down (too flat or worn)', score: 0 },
          { label: 'No physical calming measures', score: 0 },
        ]
      },
      {
        id: 'q9', num: 9,
        text: 'Have you seen traffic violations near your school that put pedestrians at risk?',
        type: 'radio',
        options: [
          { label: 'No — traffic behaviour seems generally law-abiding', score: 4 },
          { label: 'Rarely', score: 3 },
          { label: 'Occasionally', score: 2 },
          { label: 'Yes — a few times', score: 1 },
          { label: 'Yes — happens very often', score: 0 },
        ]
      },
      {
        id: 'q10', num: 10,
        text: 'How fast do vehicles usually drive here?',
        type: 'radio',
        options: [
          { label: 'Slow — Easy to cross road safely', score: 2 },
          { label: 'Somewhat slow — manageable', score: 1 },
          { label: 'Fast — Hard to cross the road', score: 0 },
          { label: 'Extremely fast — Feels scary and dangerous', score: 0 },
        ]
      },
      {
        id: 'q11', num: 11,
        text: 'How much does excessive honking and traffic noise affect you during peak hours?',
        type: 'radio',
        options: [
          { label: 'Minimal — generally quiet near school', score: 4 },
          { label: 'Occasional, not a major issue', score: 3 },
          { label: 'Moderate', score: 2 },
          { label: 'Often disruptive', score: 1 },
          { label: 'Extremely stressful — constant loud noise', score: 0 },
        ]
      },
      {
        id: 'q12', num: 12,
        text: 'How well is traffic managed along this stretch?',
        type: 'scale', min: 0, max: 4,
        minLabel: 'Very Poorly', maxLabel: 'Very Well managed',
      },
    ]
  },
  {
    id: 'pedestrian',
    title: 'Pedestrian Safety and Infrastructure',
    icon: '🚶',
    iconClass: 'green',
    desc: 'Evaluate footpaths, crossings, and pedestrian facilities',
    type: 'questions',
    maxScore: 36,
    questions: [
      {
        id: 'q13', num: 13,
        text: 'Is there a physically separated, dedicated pedestrian walkway along this road?',
        type: 'radio',
        options: [
          { label: 'Yes — clearly raised kerb separates footpath from road', score: 2 },
          { label: 'Yes — bollards, planters, or physical barrier', score: 1 },
          { label: 'Only a painted line — no physical barrier', score: 0 },
          { label: 'No footpath present', score: 0 },
        ]
      },
      {
        id: 'q14', num: 14,
        text: 'Where is the footpath present?',
        type: 'radio',
        options: [
          { label: 'On both sides of the road', score: 2 },
          { label: 'Only on one side', score: 1 },
          { label: 'No footpath at all or only in patches', score: 0 },
        ]
      },
      {
        id: 'q15', num: 15,
        text: 'Is the footpath wide enough to walk without stepping off it?',
        type: 'radio',
        options: [
          { label: 'Yes — generous width, 3 or more people could pass', score: 3 },
          { label: 'Adequate — two people just about fit', score: 2 },
          { label: 'Narrow — single file only', score: 1 },
          { label: 'Too narrow to be called a footpath', score: 0 },
        ]
      },
      {
        id: 'q16', num: 16,
        text: 'Is the footpath network continuous from where you begin walking all the way to the end point?',
        type: 'radio',
        options: [
          { label: 'Yes — fully connected, no breaks', score: 2 },
          { label: 'Mostly — only minor gaps at driveways', score: 1 },
          { label: 'Frequent gaps — I step off the path often', score: -1 },
        ]
      },
      {
        id: 'q17', num: 17,
        text: 'How often did you have to walk on the motor vehicle lane because the footpath was blocked, missing, or unusable?',
        type: 'radio',
        options: [
          { label: 'Rarely', score: 2 },
          { label: 'Sometimes', score: 1 },
          { label: 'Often', score: 0 },
        ]
      },
      {
        id: 'q18', num: 18,
        text: 'What types of obstructions do you encounter on the footpath or the road shoulder on this route? (select all that apply)',
        type: 'checkbox',
        options: [
          { label: 'Vehicles parked on the footpath — cars, motorcycles, or autos', score: 0 },
          { label: 'Motorcycles or scooters being ridden on the footpath', score: 0 },
          { label: 'Street vendors or shop extensions spilling onto the footpath', score: 0 },
          { label: 'Electric poles, transformer boxes, sign boards, or hoardings mid-footpath', score: 0 },
          { label: 'Tree pits or uncovered manholes creating trip hazards', score: 0 },
          { label: 'Broken tiles, cracked surface, or open construction pits', score: 0 },
          { label: 'Open drains, waterlogging, or garbage piled on the footpath', score: 0 },
          { label: 'Vehicles parked in front of the footpath, blocking visual connection with the road', score: 0 },
          { label: 'None — the footpath on my route is clear', score: 1, exclusive: true },
        ]
      },
      {
        id: 'q19', num: 19,
        text: 'Are there guardrails outside the school gate stretching up to 50 m in both directions?',
        type: 'radio',
        options: [
          { label: 'Yes', score: 1 },
          { label: 'No', score: 0 },
        ]
      },
      {
        id: 'q20', num: 20,
        text: 'When crossing the road, how wide is the road you must cross in one attempt?',
        type: 'radio',
        options: [
          { label: 'Narrow — 2 lanes, easy to cross quickly', score: 2 },
          { label: 'Medium — 4 lanes, manageable with care', score: 1 },
          { label: 'Wide — 6+ lanes, stressful', score: 0 },
        ]
      },
      {
        id: 'q21', num: 21,
        text: 'Is there a pedestrian crossing within approximately 50 meters of your school gate?',
        type: 'radio',
        options: [
          { label: 'Yes — Raised(Tabletop) and Marked', score: 2 },
          { label: 'Yes- Marked on a speed hump', score: 1 },
          { label: 'Yes — only marked zebra crossing', score: 1 },
          { label: 'No pedestrian crossing near the school gate', score: 0 },
        ]
      },
      {
        id: 'q22', num: 22,
        text: 'Is there a median, physically separating the carriageways?',
        type: 'radio',
        options: [
          { label: 'Yes', score: 1 },
          { label: 'No (if medium or wide road)', score: 0 },
          { label: 'No (if narrow road)', score: 1 },
        ]
      },
      {
        id: 'q23', num: 23,
        text: 'Is there a refuge island in the middle of the road?',
        type: 'radio',
        options: [
          { label: 'Yes — and it\'s accessible with a kerb ramp', score: 2 },
          { label: 'Yes — but there\'s no ramp, hard to use for specially abled children', score: 1 },
          { label: 'No refuge island — must cross full width at once (medium/wide road)', score: 0 },
          { label: 'No refuge island — must cross full width at once (narrow road)', score: 1 },
        ]
      },
      {
        id: 'q24', num: 24,
        text: 'Where the footpath meets a road crossing, is there a kerb ramp so you can step smoothly from footpath to crossing?',
        type: 'radio',
        options: [
          { label: 'Yes — proper kerb ramps on both sides of every crossing', score: 2 },
          { label: 'Some crossings have ramps, some don\'t', score: 1 },
          { label: 'No ramps — I always have to step up or down', score: 0 },
        ]
      },
      {
        id: 'q25', num: 25,
        text: 'Do vehicles yield to children or pedestrians crossing the road?',
        type: 'radio',
        options: [
          { label: 'Very Often', score: 3 },
          { label: 'Often', score: 2 },
          { label: 'Sometimes', score: 1 },
          { label: 'Rarely', score: 0 },
        ]
      },
      {
        id: 'q26', num: 26,
        text: 'Are there parked vehicles within the School Access Zone(100 m stretch on either side from the school gate)?',
        type: 'radio',
        options: [
          { label: 'No', score: 1 },
          { label: 'Yes', score: 0 },
        ]
      },
      {
        id: 'q27', num: 27,
        text: 'Do parked vehicles obstruct your view of oncoming traffic when you prepare to cross?',
        type: 'radio',
        options: [
          { label: 'No vehicles parked near the crossing — clear sightlines', score: 2 },
          { label: 'Vehicles are parked nearby but I can still see adequately', score: 1 },
          { label: 'Yes — parked vehicles block my view of traffic when I\'m about to cross', score: 0 },
        ]
      },
      {
        id: 'q28', num: 28,
        text: 'Overall, how safe do you feel walking crossing the road near your school gate?',
        type: 'scale', min: 0, max: 4,
        minLabel: 'Very Unsafe', maxLabel: 'Very Safe',
      },
      {
        id: 'q29', num: 29,
        text: 'Overall, how comfortable do you feel walking on this road stretch?',
        type: 'scale', min: 0, max: 4,
        minLabel: 'Very Uncomfortable', maxLabel: 'Very Comfortable',
      },
    ]
  },
  {
    id: 'pickup',
    title: 'Pick-Up & Drop-Off Management',
    icon: '🚗',
    iconClass: 'orange',
    desc: 'Evaluate arrival and dismissal zone conditions',
    type: 'questions',
    maxScore: 3,
    questions: [
      {
        id: 'q30', num: 30,
        text: 'Is there a designated drop-off and pick-up zone?',
        type: 'radio',
        options: [
          { label: 'Yes — inside the school premises', score: 2 },
          { label: 'Yes — near the school gates', score: 1 },
          { label: 'No — vehicles stop wherever they like in front of the gate', score: 0 },
        ]
      },
      {
        id: 'q31', num: 31,
        text: 'What does the situation outside the school gate typically look like during arrival and dismissal?',
        type: 'radio',
        options: [
          { label: 'Generally orderly — no major issues at the school gate', score: 1 },
          { label: 'Chaotic with waiting happening on the carriageway', score: 0 },
        ]
      },
    ]
  },
  {
    id: 'cycling',
    title: 'Cycling Infrastructure & Active Mobility',
    icon: '🚴',
    iconClass: 'yellow',
    desc: 'Evaluate cycling lanes, parking, and infrastructure quality',
    type: 'questions',
    maxScore: 9,
    questions: [
      {
        id: 'q32', num: 32,
        text: 'Is there a dedicated cycling lane or cycle track along your route to school?',
        type: 'radio',
        options: [
          { label: 'Yes — physically separated cycle track (kerb barrier, or guardrails)', score: 2 },
          { label: 'Only a painted cycle lane — no physical separation from traffic', score: 1 },
          { label: 'No cycle lane — I ride in mixed traffic or Only on some stretches — not continuous', score: 0 },
        ]
      },
      {
        id: 'q33', num: 33,
        text: 'Is the cycle track wide enough for two bicycles to ride side by side?',
        type: 'radio',
        options: [
          { label: 'Yes', score: 1 },
          { label: 'No', score: 0 },
          { label: 'No Cycle Track', score: 0 },
        ]
      },
      {
        id: 'q34', num: 34,
        text: 'Is there a safe place to park a cycle inside or immediately outside your school?',
        type: 'radio',
        options: [
          { label: 'Yes — covered, secure cycle parking with a locking facility', score: 2 },
          { label: 'Yes — an open area to park, but no lock facility', score: 1 },
          { label: 'Informally — students park cycles against walls or gates', score: 0 },
          { label: 'No — nowhere to safely park a cycle at school', score: 0 },
        ]
      },
      {
        id: 'q35', num: 35,
        text: 'Overall, how would you rate the cycling infrastructure on your school route?',
        type: 'scale', min: 0, max: 4,
        minLabel: 'Non-existent / dangerous', maxLabel: 'Excellent — safe and usable',
      },
    ]
  },
  {
    id: 'signage',
    title: 'Signages and Markings',
    icon: '🪧',
    iconClass: 'purple',
    desc: 'Assess road signs, pavement markings, and tactile paving',
    type: 'questions',
    maxScore: 12,
    questions: [
      {
        id: 'q36', num: 36,
        text: 'Which of the following signs or markings are present on road outside your school gate? (select all that apply)',
        type: 'checkbox',
        options: [
          { label: '"School Ahead" warning sign', score: 1 },
          { label: 'Speed limit sign (25 km/h or lower) within the school zone', score: 1 },
          { label: '\'School Ahead\' road marking', score: 1 },
          { label: 'Zebra crossing markings painted on the road', score: 1 },
          { label: 'Stop line painted before the crossing', score: 1 },
          { label: 'No-parking / no-stopping zone sign near gate', score: 1 },
          { label: 'No-honking signage', score: 1 },
          { label: 'Rumble strip road markings (painted chevrons or raised bars)', score: 1 },
          { label: 'Sign alerting drivers to reduce their speed near the school area', score: 1 },
          { label: 'Warning sign indicating pedestrians', score: 1 },
          { label: 'Warning sign for Junction ahead', score: 1 },
          { label: 'None of the above', score: 0, exclusive: true },
        ]
      },
      {
        id: 'q37', num: 37,
        text: 'Are the signages and road markings properly visible?',
        type: 'radio',
        options: [
          { label: 'Yes', score: 1 },
          { label: 'No', score: 0 },
        ]
      },
    ]
  },
  {
    id: 'enhancements',
    title: 'Enhancements in the School Proximal Zone',
    icon: '🌳',
    iconClass: 'teal',
    desc: 'Assess environment, transit access, and neighbourhood vitality',
    type: 'questions',
    maxScore: 15,
    questions: [
      {
        id: 'q38', num: 38,
        text: 'Is there any street furniture along the footpath stretch on your route — such as seating, shade, lighting, or any element that makes it a comfortable public space rather than just a walking strip?',
        type: 'checkbox',
        options: [
          { label: 'Benches or seating for waiting / resting', score: 1 },
          { label: 'Trees providing continuous shade along the walking path', score: 1 },
          { label: 'Weather shelter / canopy (especially near school gate or bus stop)', score: 1 },
          { label: 'Street lighting along the footpath', score: 1 },
          { label: 'Drinking water point or water kiosk', score: 1 },
          { label: 'None of the above', score: 0, exclusive: true },
        ]
      },
      {
        id: 'q39', num: 39,
        text: 'Which public transport stops are available within walking distance to the school?',
        type: 'checkbox',
        options: [
          { label: 'AMTS', score: 1 },
          { label: 'BRTS', score: 1 },
          { label: 'Metro', score: 1 },
          { label: 'There is no public transport stop nearby', score: 0, exclusive: true },
        ]
      },
      {
        id: 'q40', num: 40,
        text: 'Are there parks or gardens within walking distance of the school?',
        type: 'radio',
        options: [
          { label: 'Yes', score: 1 },
          { label: 'No', score: 0 },
        ]
      },
      {
        id: 'q41', num: 41,
        text: 'How safe is it to access the public transit stops?',
        type: 'radio',
        options: [
          { label: 'Very Safe: Can directly access from the pedestrian walkway or with safe pedestrian crossing along with calming measures', score: 2 },
          { label: 'Partial — I have to cross the road or walk on the carriageway at some point', score: 1 },
          { label: 'Very Unsafe — no footpath or crossing connects to the stop', score: 0 },
          { label: 'There is no public transport stop nearby', score: 0 },
        ]
      },
      {
        id: 'q42', num: 42,
        text: 'Rate how vibrant and inviting the area feels',
        type: 'scale', min: 0, max: 4,
        minLabel: 'Not vibrant at all', maxLabel: 'Very vibrant and inviting',
      },
    ]
  },
];


// ================================================================
// STATE
// ================================================================
const JUNCTION_SECTIONS = [
  {
    id: 'location',
    title: 'Survey Location Details',
    icon: '📍',
    iconClass: 'blue',
    desc: 'Enter junction location and coordinate details',
    type: 'location',
    maxScore: 0,
  },
  {
    id: 'layout',
    title: 'Junction Layout',
    icon: '🔀',
    iconClass: 'purple',
    desc: 'Assess the physical layout of the junction',
    type: 'questions',
    maxScore: 6,
    questions: [
      {
        id: 'jq4', num: 4,
        text: 'What type of junction is it?',
        type: 'radio',
        options: [
          { label: '3-leg', score: 0 },
          { label: '4-leg', score: 0 },
          { label: 'Roundabout', score: 0 },
          { label: '5 or more legs', score: 0 },
        ]
      },
      {
        id: 'jq5', num: 5,
        text: 'Is the junction layout, visually confusing?',
        type: 'radio',
        options: [
          { label: 'No', score: 1 },
          { label: 'Yes', score: 0 },
        ]
      },
      {
        id: 'jq6', num: 6,
        text: 'Left turn channelisation',
        type: 'radio',
        options: [
          { label: 'Refuge island', score: 3 },
          { label: 'Raised kerb', score: 2 },
          { label: 'Permanent Bollards or guardrails', score: 2 },
          { label: 'Tactile bollards', score: 1 },
          { label: 'Painted turn lane', score: 0 },
          { label: 'No channelisation', score: 0 },
        ]
      },
      {
        id: 'jq7', num: 7,
        text: 'What\'s at the center of the intersection/junction?',
        type: 'radio',
        options: [
          { label: 'Landscaping', score: 2 },
          { label: 'Box Junction', score: 1 },
          { label: 'Asphalt', score: 0 },
        ]
      }
    ]
  },
  {
    id: 'speed',
    title: 'Speed and traffic calming at junction',
    icon: '🚦',
    iconClass: 'red',
    desc: 'Assess speed control measures',
    type: 'questions',
    maxScore: 2,
    questions: [
      {
        id: 'jq8', num: 8,
        text: 'Is there a physical traffic calming measure (table-top crossing, speed table, rumble strips, speed hump) on each arm before the junction stop line?',
        type: 'radio',
        options: [
          { label: 'Yes — on all arms, and vehicles noticeably slow down', score: 2 },
          { label: 'Yes — on some arms only', score: 1 },
          { label: 'No', score: 0 },
        ]
      }
    ]
  },
  {
    id: 'pedestrian',
    title: 'Pedestrian and Walking Infrastructure',
    icon: '🚶',
    iconClass: 'green',
    desc: 'Assess pedestrian infrastructure',
    type: 'questions',
    maxScore: 16,
    questions: [
      {
        id: 'jq9', num: 9,
        text: 'Are there Transverse Bar Markings (TBM), or rumble strips on the approach arms to warn drivers of the junction?',
        type: 'radio',
        options: [
          { label: 'Yes — TBM sets present on all main approach arms', score: 2 },
          { label: 'Yes — on some arms only', score: 1 },
          { label: 'No', score: 0 },
        ]
      },
      {
        id: 'jq10', num: 10,
        text: 'Is there a stop line road marking?',
        type: 'radio',
        options: [
          { label: 'Yes- On all arms', score: 2 },
          { label: 'Yes- On some arms', score: 1 },
          { label: 'No', score: 0 },
        ]
      },
      {
        id: 'jq11', num: 11,
        text: 'How fast are vehicles typically travelling as they approach the junction?',
        type: 'radio',
        options: [
          { label: 'Slow — Easy to cross road safely', score: 2 },
          { label: 'Somewhat slow — manageable', score: 1 },
          { label: 'Fast — Hard to cross the road', score: 0 },
          { label: 'Extremely fast — Feels scary and dangerous', score: 0 },
        ]
      },
      {
        id: 'jq12', num: 12,
        text: 'Is there a marked pedestrian crossing on each arm of the junction?',
        type: 'radio',
        options: [
          { label: 'Yes — all arms have clearly marked pedestrian crossings', score: 2 },
          { label: 'Some arms have crossings, others do not', score: 1 },
          { label: 'No pedestrian crossings on any arm', score: 0 },
        ]
      },
      {
        id: 'jq13', num: 13,
        text: 'What type of pedestrian crossing is provided at this junction?',
        type: 'radio',
        options: [
          { label: 'Raised / table-top crossings on all arms', score: 3 },
          { label: 'Table-top on some arms, flat marking on others', score: 2 },
          { label: 'Flat zebra markings only (no raise) — painted in standard black & white', score: 1 },
          { label: 'No markings at all', score: 0 },
        ]
      },
      {
        id: 'jq14', num: 14,
        text: 'Is the pedestrian crossing effective (are you able to cross the entire road without stepping off the crossing at any point)?',
        type: 'radio',
        options: [
          { label: 'Yes', score: 1 },
          { label: 'No', score: 0 },
        ]
      },
      {
        id: 'jq15', num: 15,
        text: 'Is a pedestrian refuge island provided in the median of each major arm?',
        type: 'radio',
        options: [
          { label: 'Yes — refuge islands present on all major arms', score: 2 },
          { label: 'Yes — present on some arms only', score: 1 },
          { label: 'No refuge islands anywhere at this junction', score: 0 },
        ]
      },
      {
        id: 'jq16', num: 16,
        text: 'Are kerb ramps provided at every crossing point where the footpath meets the road?',
        type: 'radio',
        options: [
          { label: 'Yes — kerb ramps at every crossing point on every arm', score: 2 },
          { label: 'Some crossing points have ramps, others do not', score: 1 },
          { label: 'No kerb ramps anywhere at this junction', score: 0 },
        ]
      },
      {
        id: 'jq17', num: 17,
        text: 'Is tactile paving (textured, raised tiles) provided at crossing points to guide visually impaired pedestrians?',
        type: 'radio',
        options: [
          { label: 'Yes — tactile paving at all crossing points around the junction', score: 2 },
          { label: 'At some crossing points only', score: 1 },
          { label: 'No tactile paving at any crossing point', score: 0 },
        ]
      },
      {
        id: 'jq18', num: 18,
        text: 'How safe you feel crossing the road at this junction',
        type: 'scale', min: 0, max: 4,
        minLabel: 'Extremely Unsafe', maxLabel: 'Totally Safe',
      }
    ]
  },
  {
    id: 'signals',
    title: 'Signals and Beacons',
    icon: '🚥',
    iconClass: 'orange',
    desc: 'Evaluate signalization',
    type: 'questions',
    maxScore: 5,
    questions: [
      {
        id: 'jq19', num: 19,
        text: 'Is this junction signalized (has traffic lights)?',
        type: 'radio',
        options: [
          { label: 'Yes — full traffic signal control on all arms', score: 2 },
          { label: 'Yes — signals on some arms but not all', score: 1 },
          { label: 'Completely Unsignalized', score: 0 },
        ]
      },
      {
        id: 'jq20', num: 20,
        text: 'Are there signals allowing pedestrians to cross?',
        type: 'radio',
        options: [
          { label: 'Yes', score: 1 },
          { label: 'No', score: 0 },
        ]
      },
      {
        id: 'jq21', num: 21,
        text: 'What is the approximate pedestrian green (walk) phase duration at this junction?',
        type: 'radio',
        options: [
          { label: '25 seconds or more — ample time for children to cross safely', score: 2 },
          { label: '20–24 seconds — meets the minimum IRC requirement', score: 1 },
          { label: 'Less than 20 seconds — insufficient for children', score: 0 },
          { label: 'Unable to measure / no pedestrian signals', score: 0 },
        ]
      }
    ]
  },
  {
    id: 'parking',
    title: 'Parking and Obstructions',
    icon: '🚙',
    iconClass: 'yellow',
    desc: 'Assess obstructions and visibility',
    type: 'questions',
    maxScore: 4,
    questions: [
      {
        id: 'jq22', num: 22,
        text: 'Is there on street parking within 30 meters of the junction?',
        type: 'radio',
        options: [
          { label: 'No', score: 1 },
          { label: 'Yes', score: 0 },
        ]
      },
      {
        id: 'jq23', num: 23,
        text: 'Do parked vehicles obstruct the sight lines of pedestrians about to cross at any arm of the junction?',
        type: 'radio',
        options: [
          { label: 'No — sight lines are clear at all crossing points', score: 2 },
          { label: 'Partially — some obstruction but manageable', score: 1 },
          { label: 'Yes — parked vehicles seriously block pedestrian visibility at crossings', score: 0 },
        ]
      },
      {
        id: 'jq24', num: 24,
        text: 'What types of obstructions are present at or near the junction?',
        type: 'checkbox',
        options: [
          { label: 'Vehicles parked on the footpath or crossing', score: 0 },
          { label: 'Electric poles / transformer boxes / utility boxes in the pedestrian path', score: 0 },
          { label: 'Open manholes, broken tiles, or construction works', score: 0 },
          { label: 'Debris or garbage on the road', score: 0 },
          { label: 'Hoardings or banners blocking road signs or crossing visibility', score: 0 },
          { label: 'None of the above — junction area is clear', score: 1, exclusive: true },
        ]
      }
    ]
  },
  {
    id: 'enforcement',
    title: 'Enforcement and Driver Behaviour',
    icon: '👮',
    iconClass: 'teal',
    desc: 'Assess enforcement and driver compliance',
    type: 'questions',
    maxScore: 6,
    questions: [
      {
        id: 'jq25', num: 25,
        text: 'Is there visible traffic enforcement at this junction by traffic police?',
        type: 'radio',
        options: [
          { label: 'Yes', score: 1 },
          { label: 'No', score: 0 },
        ]
      },
      {
        id: 'jq26', num: 26,
        text: 'How often do vehicles run the red light on this junction?',
        type: 'radio',
        options: [
          { label: 'Rarely', score: 2 },
          { label: 'Sometimes', score: 1 },
          { label: 'Often', score: 0 },
          { label: 'No signals at this junction', score: 0 },
        ]
      },
      {
        id: 'jq27', num: 27,
        text: 'Do vehicles drive/stop on the footpaths at this junction?',
        type: 'radio',
        options: [
          { label: 'No', score: 1 },
          { label: 'Yes', score: 0 },
        ]
      },
      {
        id: 'jq28', num: 28,
        text: 'Do vehicles often stop on the pedestrian crossing, instead of the stop line?',
        type: 'radio',
        options: [
          { label: 'No', score: 1 },
          { label: 'Yes', score: 0 },
        ]
      },
      {
        id: 'jq29', num: 29,
        text: 'Do vehicles yield to pedestrians on the crossings(slow down or stop when pedestrians cross the road)?',
        type: 'radio',
        options: [
          { label: 'Yes', score: 1 },
          { label: 'No', score: 0 },
        ]
      }
    ]
  }
];

let currentModal = null;      // 'school' | 'other' | 'junction'
let currentSectionIdx = 0;
let answers = {};             // { questionId: value }
let sections = [];
let currentAssessmentId = null;
let completedAssessments = JSON.parse(localStorage.getItem('schoolZoneAssessments') || '[]'); // History

function saveAssessments() {
  localStorage.setItem('schoolZoneAssessments', JSON.stringify(completedAssessments));
}

function clearAssessments() {
  if (confirm('Are you sure you want to clear all assessment history from the map?')) {
    completedAssessments = [];
    saveAssessments();
    if (document.getElementById('results-overlay').style.display === 'flex') {
      closeResults();
    }
  }
}

// ================================================================
// OPEN / CLOSE MODAL
// ================================================================
function openModal(type) {
  currentModal = type;
  currentSectionIdx = 0;
  answers = {};
  currentAssessmentId = Date.now();

  if (type === 'school') {
    sections = SCHOOL_ROAD_SECTIONS;
    document.getElementById('modal-badge').textContent = '🏫 School Road Assessment';
    document.getElementById('modal-title').textContent = 'School Road Questionnaire';
  } else if (type === 'other') {
    sections = 'other';
    document.getElementById('modal-badge').textContent = '🛣️ Other Road Assessment';
    document.getElementById('modal-title').textContent = 'Other Road Questionnaire';
  } else {
    sections = JUNCTION_SECTIONS;
    document.getElementById('modal-badge').textContent = '🔀 Junction Assessment';
    document.getElementById('modal-title').textContent = 'Junction Questionnaire';
  }

  renderSection();
  document.getElementById('modal-overlay').classList.add('active');
  document.getElementById('modal-overlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.getElementById('modal-overlay').style.display = 'none';
  document.body.style.overflow = '';
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

function closeResults() {
  document.getElementById('results-overlay').style.display = 'none';
  document.body.style.overflow = '';
}

function resetForm() {
  closeResults();
  closeModal();
  answers = {};
  currentSectionIdx = 0;
}

// ================================================================
// RENDER SECTION
// ================================================================
function renderSection() {
  if (sections === 'other') {
    renderComingSoon(sections);
    return;
  }

  const total = sections.length;
  const pct = ((currentSectionIdx + 1) / total) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-label').textContent = `Section ${currentSectionIdx + 1} of ${total}`;

  const sec = sections[currentSectionIdx];
  const body = document.getElementById('modal-body');

  let html = `
    <div class="section-header">
      <div class="section-icon ${sec.iconClass}">${sec.icon}</div>
      <div class="section-header-text">
        <h3>${sec.title}</h3>
        <p>${sec.desc}</p>
      </div>
    </div>
  `;

  if (sec.type === 'location') {
    html += renderLocationForm();
  } else {
    sec.questions.forEach(q => { html += renderQuestion(q); });
  }

  body.innerHTML = html;
  body.scrollTop = 0;

  // Restore saved answers
  restoreAnswers(sec);

  // Prev/Next buttons
  document.getElementById('btn-prev').disabled = currentSectionIdx === 0;
  const isLast = currentSectionIdx === sections.length - 1;
  document.getElementById('btn-next').textContent = isLast ? 'View Results 📊' : 'Next →';
}

function renderLocationForm() {
  const loc = answers['location'] || {};
  if (currentModal === 'junction') {
    return `
      <div class="location-grid">
        <div class="form-group full-width">
          <label>School Name</label>
          <input type="text" id="loc-school-name" placeholder="e.g. Navjivan Primary School" value="${loc['school-name'] || ''}" />
        </div>
        <div class="form-group full-width">
          <label>School Coordinates</label>
          <div class="coord-input-wrap" onclick="openMapPicker('loc-school-coords', 'School Location')">
            <input type="text" id="loc-school-coords" placeholder="Click map icon to pick" value="${loc['school-coords'] || ''}" readonly />
            <div class="coord-pick-btn" title="Pick on map">📍</div>
          </div>
        </div>
        <div class="form-group full-width">
          <label>Junction Name</label>
          <input type="text" id="loc-junction-name" placeholder="e.g. Income Tax Circle" value="${loc['junction-name'] || ''}" />
        </div>
        <div class="form-group full-width">
          <label>Junction Coordinates</label>
          <div class="coord-input-wrap" onclick="openMapPicker('loc-junction-coords', 'Junction Location')">
            <input type="text" id="loc-junction-coords" placeholder="Click map icon to pick" value="${loc['junction-coords'] || ''}" readonly />
            <div class="coord-pick-btn" title="Pick on map">📍</div>
          </div>
        </div>
      </div>
    `;
  }
  return `
    <div class="location-grid">
      <div class="form-group full-width">
        <label>School Name</label>
        <input type="text" id="loc-school-name" placeholder="e.g. Navjivan Primary School" value="${loc['school-name'] || ''}" />
      </div>
      <div class="form-group full-width">
        <label>School Coordinates</label>
        <div class="coord-input-wrap" onclick="openMapPicker('loc-school-coords', 'School Location')">
          <input type="text" id="loc-school-coords" placeholder="Click map icon to pick" value="${loc['school-coords'] || ''}" readonly />
          <div class="coord-pick-btn" title="Pick on map">📍</div>
        </div>
      </div>
      <div class="form-group full-width">
        <label>Starting Point Coordinates</label>
        <div class="coord-input-wrap" onclick="openMapPicker('loc-start-coords', 'Starting Point')">
          <input type="text" id="loc-start-coords" placeholder="Click map icon to pick" value="${loc['start-coords'] || ''}" readonly />
          <div class="coord-pick-btn" title="Pick on map">📍</div>
        </div>
      </div>
      <div class="form-group full-width">
        <label>End Point Coordinates</label>
        <div class="coord-input-wrap" onclick="openMapPicker('loc-end-coords', 'End Point')">
          <input type="text" id="loc-end-coords" placeholder="Click map icon to pick" value="${loc['end-coords'] || ''}" readonly />
          <div class="coord-pick-btn" title="Pick on map">📍</div>
        </div>
      </div>
      <div class="form-group full-width">
        <label>Name of the Road</label>
        <input type="text" id="loc-road-name" placeholder="e.g. SG Highway – School Gate Stretch" value="${loc['road-name'] || ''}" />
      </div>
    </div>
  `;
}

function renderQuestion(q) {
  let inner = '';
  if (q.type === 'radio') {
    inner = `<div class="options-list" id="opts-${q.id}">` +
      q.options.map((opt, i) => {
        const scoreClass = opt.score > 0 ? 'score-pos' : 'score-zero';
        const scoreBadge = `<span class="option-score ${scoreClass}">${opt.score > 0 ? '+' : ''}${opt.score}</span>`;
        return `
          <div class="option-item" id="opt-${q.id}-${i}" onclick="selectRadio('${q.id}', ${i}, ${opt.score}, this)">
            <input type="radio" name="${q.id}" id="${q.id}-${i}" value="${i}" data-score="${opt.score}" />
            <label for="${q.id}-${i}">${opt.label}</label>
            ${scoreBadge}
          </div>
        `;
      }).join('') + `</div>`;
  } else if (q.type === 'checkbox') {
    inner = `<div class="options-list" id="opts-${q.id}">` +
      q.options.map((opt, i) => {
        const scoreClass = opt.score > 0 ? 'score-pos' : 'score-zero';
        const scoreBadge = `<span class="option-score ${scoreClass}">${opt.score > 0 ? '+' : ''}${opt.score}</span>`;
        return `
          <div class="option-item" id="opt-${q.id}-${i}" onclick="toggleCheckbox('${q.id}', ${i}, ${opt.score}, ${!!opt.exclusive}, this)">
            <input type="checkbox" name="${q.id}" id="${q.id}-${i}" value="${i}" data-score="${opt.score}" data-exclusive="${!!opt.exclusive}" />
            <label for="${q.id}-${i}">${opt.label}</label>
            ${scoreBadge}
          </div>
        `;
      }).join('') + `</div>`;
  } else if (q.type === 'scale') {
    const btns = [];
    for (let v = q.min; v <= q.max; v++) {
      btns.push(`<button class="rating-btn" id="rb-${q.id}-${v}" data-val="${v}" onclick="selectScale('${q.id}', ${v}, this)">${v}</button>`);
    }
    inner = `
      <div class="rating-scale" id="scale-${q.id}">${btns.join('')}</div>
      <div class="rating-labels"><span>${q.minLabel}</span><span>${q.maxLabel}</span></div>
    `;
  } else if (q.type === 'scale10') {
    const btns = [];
    for (let v = q.min; v <= q.max; v++) {
      btns.push(`<button class="rating-btn" id="rb-${q.id}-${v}" data-val="${v}" onclick="selectScale('${q.id}', ${v}, this)">${v}</button>`);
    }
    inner = `
      <div class="rating-scale" id="scale-${q.id}">${btns.join('')}</div>
      <div class="rating-labels"><span>${q.minLabel}</span><span>${q.maxLabel}</span></div>
    `;
  } else if (q.type === 'text') {
    const saved = answers[q.id] || '';
    inner = `<textarea id="txt-${q.id}" placeholder="Write your thoughts here..." rows="3" oninput="answers['${q.id}']={text:this.value,score:0}">${saved.text || ''}</textarea>`;
  }

  return `
    <div class="question-group">
      <div class="question-label">
        <span class="q-num">${q.num}</span>
        <span>${q.text}</span>
      </div>
      ${inner}
    </div>
  `;
}

function renderComingSoon(type) {
  document.getElementById('progress-fill').style.width = '100%';
  document.getElementById('progress-label').textContent = 'Coming Soon';
  document.getElementById('btn-next').textContent = 'Close';
  document.getElementById('btn-prev').disabled = true;

  const icon = type === 'other' ? '🛣️' : '🔀';
  const label = type === 'other' ? 'Other Road' : 'Junction';

  document.getElementById('modal-body').innerHTML = `
    <div class="coming-soon">
      <div class="cs-icon">${icon}</div>
      <h3>${label} Assessment – Coming Soon</h3>
      <p>The ${label.toLowerCase()} assessment questionnaire is currently being developed. Please check back soon or use the School Road assessment in the meantime.</p>
    </div>
  `;
}

// ================================================================
// INTERACTION HANDLERS
// ================================================================
function selectRadio(qId, idx, score, el) {
  // Deselect all
  const opts = document.querySelectorAll(`[id^="opt-${qId}-"]`);
  opts.forEach(o => { o.classList.remove('selected'); o.querySelector('input').checked = false; });
  // Select this
  el.classList.add('selected');
  el.querySelector('input').checked = true;
  answers[qId] = { optIdx: idx, score };
}

function toggleCheckbox(qId, idx, score, isExclusive, el) {
  const cb = el.querySelector('input');
  const willCheck = !cb.checked;

  if (isExclusive && willCheck) {
    // Uncheck all others
    const allCbs = document.querySelectorAll(`[name="${qId}"]`);
    allCbs.forEach((c, i) => {
      c.checked = false;
      const item = document.getElementById(`opt-${qId}-${i}`);
      if (item) item.classList.remove('selected');
    });
  } else if (willCheck) {
    // Uncheck any exclusive option
    const allCbs = document.querySelectorAll(`[name="${qId}"][data-exclusive="true"]`);
    allCbs.forEach(c => {
      const i = c.id.split('-').pop();
      c.checked = false;
      const item = document.getElementById(`opt-${qId}-${i}`);
      if (item) item.classList.remove('selected');
    });
  }

  cb.checked = willCheck;
  el.classList.toggle('selected', willCheck);

  // Recalculate score for checkbox group
  const allSelected = document.querySelectorAll(`[name="${qId}"]:checked`);
  let total = 0;
  let idxList = [];
  allSelected.forEach(c => {
    total += parseFloat(c.dataset.score);
    idxList.push(parseInt(c.value));
  });
  answers[qId] = { idxList, score: total };
}

function selectScale(qId, val, btn) {
  const container = document.getElementById(`scale-${qId}`);
  container.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  answers[qId] = { value: val, score: val };
}

// ================================================================
// RESTORE ANSWERS (when navigating back)
// ================================================================
function restoreAnswers(sec) {
  if (sec.type === 'location') return; // location inputs already have values

  (sec.questions || []).forEach(q => {
    const saved = answers[q.id];
    if (!saved) return;

    if (q.type === 'radio' && saved.optIdx !== undefined) {
      const el = document.getElementById(`opt-${q.id}-${saved.optIdx}`);
      if (el) { el.classList.add('selected'); el.querySelector('input').checked = true; }
    } else if (q.type === 'checkbox' && saved.idxList) {
      saved.idxList.forEach(i => {
        const el = document.getElementById(`opt-${q.id}-${i}`);
        if (el) { el.classList.add('selected'); el.querySelector('input').checked = true; }
      });
    } else if ((q.type === 'scale' || q.type === 'scale10') && saved.value !== undefined) {
      const btn = document.getElementById(`rb-${q.id}-${saved.value}`);
      if (btn) btn.classList.add('selected');
    }
  });
}

// ================================================================
// NAVIGATION
// ================================================================
function saveCurrentSection() {
  if (typeof sections !== 'object' || sections === 'other') return;
  const sec = sections[currentSectionIdx];

  if (sec.type === 'location') {
    if (currentModal === 'junction') {
      answers['location'] = {
        'school-name': document.getElementById('loc-school-name')?.value || '',
        'school-coords': document.getElementById('loc-school-coords')?.value || '',
        'junction-name': document.getElementById('loc-junction-name')?.value || '',
        'junction-coords': document.getElementById('loc-junction-coords')?.value || '',
      };
    } else {
      answers['location'] = {
        'school-name': document.getElementById('loc-school-name')?.value || '',
        'school-coords': document.getElementById('loc-school-coords')?.value || '',
        'start-coords': document.getElementById('loc-start-coords')?.value || '',
        'end-coords': document.getElementById('loc-end-coords')?.value || '',
        'road-name': document.getElementById('loc-road-name')?.value || '',
      };
    }
  }
}

function nextSection() {
  if (sections === 'other') { closeModal(); return; }

  saveCurrentSection();
  const isLast = currentSectionIdx === sections.length - 1;
  if (isLast) {
    showResults();
    return;
  }
  currentSectionIdx++;
  renderSection();
}

function prevSection() {
  saveCurrentSection();
  if (currentSectionIdx > 0) { currentSectionIdx--; renderSection(); }
}

// ================================================================
// SCORE CALCULATION
// ================================================================
function calcScores() {
  const scoreable = sections.filter(s => s.type === 'questions');
  let grandTotal = 0, grandMax = 0;
  const sectionResults = [];

  scoreable.forEach(sec => {
    let secScore = 0, secMax = sec.maxScore;
    (sec.questions || []).forEach(q => {
      const a = answers[q.id];
      if (a && a.score !== undefined && q.type !== 'text') {
        secScore += a.score;
      }
    });
    secScore = Math.min(secScore, secMax); // cap at max
    sectionResults.push({ title: sec.title, icon: sec.icon, score: secScore, max: secMax, pct: secMax > 0 ? (secScore / secMax) * 100 : 0 });
    grandTotal += secScore;
    grandMax += secMax;
  });

  return { grandTotal, grandMax, pct: grandMax > 0 ? (grandTotal / grandMax) * 100 : 0, sectionResults };
}

// ================================================================
// RESULTS
// ================================================================
function getScoreColour(pct) {
  if (pct < 25) return { cls: 'red', label: 'Critical – Needs Urgent Intervention', fill: 'fill-red', badge: 'bg-red', text: 'c-red' };
  if (pct < 50) return { cls: 'orange', label: 'Poor – Significant Improvements Needed', fill: 'fill-orange', badge: 'bg-orange', text: 'c-orange' };
  if (pct < 75) return { cls: 'yellow', label: 'Moderate – Some Improvements Recommended', fill: 'fill-yellow', badge: 'bg-yellow', text: 'c-yellow' };
  return { cls: 'green', label: 'Good – Well-Performing School Zone', fill: 'fill-green', badge: 'bg-green', text: 'c-green' };
}

function showResults() {
  const { grandTotal, grandMax, pct, sectionResults } = calcScores();
  const colour = getScoreColour(pct);

  // Keep track of assessment
  const assessmentData = {
    id: currentAssessmentId,
    type: currentModal,
    loc: JSON.parse(JSON.stringify(answers['location'] || {})),
    pct,
    colour
  };
  const existingIdx = completedAssessments.findIndex(a => a.id === currentAssessmentId);
  if (existingIdx > -1) completedAssessments[existingIdx] = assessmentData;
  else completedAssessments.push(assessmentData);

  saveAssessments();

  let resTitle = 'Score Summary';
  if (answers['location']) {
    if (currentModal === 'junction' && answers['location']['junction-name']) {
      resTitle = `Results – ${answers['location']['junction-name']}`;
    } else if (answers['location']['school-name']) {
      resTitle = `Results – ${answers['location']['school-name']}`;
    }
  }

  document.getElementById('results-title').textContent = resTitle;

  let secCardsHtml = sectionResults.map(sr => {
    const sc = getScoreColour(sr.pct);
    return `
      <div class="section-score-card">
        <div class="ssc-header">
          <div class="ssc-title">${sr.icon} ${sr.title}</div>
          <div class="ssc-score-badge ${sc.badge} ${sc.text}">${sr.score} / ${sr.max}</div>
        </div>
        <div class="ssc-bar-track"><div class="ssc-bar-fill ${sc.fill}" style="width:${sr.pct}%"></div></div>
        <div class="ssc-percent">${sr.pct.toFixed(0)}% score</div>
      </div>
    `;
  }).join('');

  document.getElementById('results-body').innerHTML = `
    <div class="overall-score-wrap">
      <div class="overall-score-label">Overall Safety Score</div>
      <div class="overall-score-value ${colour.text}">${grandTotal}</div>
      <div class="overall-score-max">out of ${grandMax} points</div>
      <div class="gradient-bar-wrap">
        <div class="gradient-bar-bg">
          <div class="gradient-bar-needle" id="gradient-needle" style="left: 0%"></div>
        </div>
        <div class="gradient-bar-labels">
          <span>0 – Critical</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100% – Safe</span>
        </div>
      </div>
      <div class="overall-verdict ${colour.badge} ${colour.text}">${colour.label}</div>
    </div>

    <div class="section-scores-grid">
      ${secCardsHtml}
    </div>

    <!-- Map Section -->
    <div class="map-section" id="map-section" style="display:none;">
      <div class="map-header">
        <span class="map-title">📍 Road Stretch Map</span>
        <span class="map-subtitle" id="map-subtitle">Color-coded by safety score</span>
      </div>
      <div id="results-map"></div>
      <div class="map-legend" id="map-legend">
        <span class="legend-item"><span class="leg-dot" style="background:#8b2500"></span>Critical (&lt;25%)</span>
        <span class="legend-item"><span class="leg-dot" style="background:#b35a00"></span>Poor (25–50%)</span>
        <span class="legend-item"><span class="leg-dot" style="background:#7a6800"></span>Moderate (50–75%)</span>
        <span class="legend-item"><span class="leg-dot" style="background:#1a5c28"></span>Good (75–100%)</span>
      </div>
    </div>
  `;

  document.getElementById('results-overlay').style.display = 'flex';
  closeModal();

  // Animate needle after render
  setTimeout(() => {
    const needle = document.getElementById('gradient-needle');
    if (needle) needle.style.left = pct + '%';
    renderMap();
    
    // Sync with Google Sheets if URL is configured
    if (SHEETS_WEBHOOK_URL && SHEETS_WEBHOOK_URL !== 'PASTE_YOUR_URL_HERE') {
      syncAssessmentToSheets(assessmentData, sectionResults, grandMax);
    }
  }, 100);
}

// ================================================================
// DATABASE SYNC (GOOGLE SHEETS)
// ================================================================
async function syncAssessmentToSheets(assmnt, sectionResults, grandMax) {
  const statusEl = document.getElementById('sync-status');
  if (statusEl) {
    statusEl.innerHTML = '<span class="sync-spinner"></span> Syncing to database...';
    statusEl.style.display = 'inline-flex';
  }

  // Flatten section scores for the row
  const sectionRows = sectionResults.map(sr => `${sr.title}: ${sr.score}/${sr.max}`);

  const payload = {
    timestamp: new Date().toISOString(),
    type: assmnt.type === 'school' ? 'School Road' : (assmnt.type === 'junction' ? 'Junction' : 'Other Road'),
    schoolName: assmnt.loc['school-name'],
    roadName: assmnt.loc['road-name'] || assmnt.loc['junction-name'],
    schoolCoords: assmnt.loc['school-coords'],
    startCoords: assmnt.loc['start-coords'],
    endCoords: assmnt.loc['end-coords'],
    junctionCoords: assmnt.loc['junction-coords'],
    overallScore: Math.round(assmnt.pct * grandMax / 100),
    maxScore: grandMax,
    pct: assmnt.pct,
    verdict: assmnt.colour.label,
    sectionRows: sectionRows
  };

  try {
    const response = await fetch(SHEETS_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors', // Apps Script requires no-cors for simple POSTs
      cache: 'no-cache',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    // With no-cors, we can't actually read the response, but if it doesn't throw, it's usually fine
    if (statusEl) {
      statusEl.innerHTML = '✅ Synced to database';
      statusEl.classList.add('sync-success');
    }
  } catch (err) {
    console.error('Sync failed:', err);
    if (statusEl) {
      statusEl.innerHTML = '⚠️ Saved locally (Offline)';
    }
  }
}

// ================================================================
// CSV EXPORT (LOCAL BACKUP)
// ================================================================
function exportAllToCSV() {
  if (completedAssessments.length === 0) {
    alert('No assessments to export.');
    return;
  }

  // Headers
  const headers = [
    'Timestamp', 'Type', 'School Name', 'Road / Junction Name',
    'School Coords', 'Start Coords', 'End Coords', 'Junction Coords',
    'Percentage', 'Verdict'
  ];
  
  const rows = completedAssessments.map(a => {
    return [
      new Date(a.id).toLocaleString(),
      a.type,
      `"${(a.loc['school-name'] || '').replace(/"/g, '""')}"`,
      `"${((a.loc['road-name'] || a.loc['junction-name']) || '').replace(/"/g, '""')}"`,
      `"${(a.loc['school-coords'] || '').replace(/"/g, '""')}"`,
      `"${(a.loc['start-coords'] || '').replace(/"/g, '""')}"`,
      `"${(a.loc['end-coords'] || '').replace(/"/g, '""')}"`,
      `"${(a.loc['junction-coords'] || '').replace(/"/g, '""')}"`,
      `${a.pct.toFixed(1)}%`,
      `"${(a.colour.label || '').replace(/"/g, '""')}"`
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `school_zone_assessments_${new Date().toISOString().slice(0,10)}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ================================================================
// MAP RENDERING
// ================================================================
let _leafletMap = null;

function getMapLineColour(pct) {
  if (pct < 25) return '#8b2500';
  if (pct < 50) return '#b35a00';
  if (pct < 75) return '#7a6800';
  return '#1a5c28';
}

// Decode Google-style encoded polyline (used by OSRM)
function decodePolyline(encoded) {
  const coords = [];
  let index = 0, lat = 0, lng = 0;
  while (index < encoded.length) {
    let shift = 0, result = 0, b;
    do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
    lat += (result & 1) ? ~(result >> 1) : result >> 1;
    shift = 0; result = 0;
    do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
    lng += (result & 1) ? ~(result >> 1) : result >> 1;
    coords.push([lat / 1e5, lng / 1e5]);
  }
  return coords;
}

function drawMapRoute(map, latlngs, lineColor, roadName, pct, colour) {
  // Halo
  L.polyline(latlngs, { color: lineColor, weight: 18, opacity: 0.22, lineCap: 'round' }).addTo(map);
  // Main line
  const poly = L.polyline(latlngs, { color: lineColor, weight: 7, opacity: 0.95, lineCap: 'round' }).addTo(map);
  poly.bindPopup(`<b>${roadName}</b><br>Safety Score: <b>${pct.toFixed(1)}%</b><br>${colour.label}`, { closeButton: false });
  return poly;
}

async function renderMap() {
  const mapSection = document.getElementById('map-section');
  const mapSubtitle = document.getElementById('map-subtitle');

  if (completedAssessments.length === 0) {
    mapSection.style.display = 'none';
    return;
  }

  mapSection.style.display = 'block';

  const mapHeaderEl = document.querySelector('.map-header .map-title');
  if (mapHeaderEl) {
    mapHeaderEl.textContent = completedAssessments.length > 1 ? '📍 Overall Assessments Map' : (currentModal === 'junction' ? '📍 Junction Map' : '📍 Road Stretch Map');
  }

  if (completedAssessments.length > 1) {
    mapSubtitle.textContent = `Showing ${completedAssessments.length} assessment(s)`;
  } else {
    const cAssmnt = completedAssessments[0];
    const rName = cAssmnt.type === 'junction' ? (cAssmnt.loc['junction-name'] || 'Junction') : (cAssmnt.loc['road-name'] || 'Assessed Road Stretch');
    mapSubtitle.textContent = `${rName} – ${cAssmnt.colour.label}`;
  }

  // Destroy previous map instance
  if (_leafletMap) { _leafletMap.remove(); _leafletMap = null; }
  const mapEl = document.getElementById('results-map');
  mapEl.innerHTML = '';

  _leafletMap = L.map('results-map', { zoomControl: true });

  L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
    attribution: '© Google Maps',
    maxZoom: 21,
  }).addTo(_leafletMap);

  function parseCoords(str) {
    if (!str) return [NaN, NaN];
    const cleaned = str.replace(/[()]/g, '').trim();
    const parts = cleaned.split(/[\s,]+/).map(s => parseFloat(s));
    return parts.length >= 2 ? [parts[0], parts[1]] : [NaN, NaN];
  }

  const allBounds = L.latLngBounds();
  let hasValidFeature = false;
  // Keep track of rendered schools to avoid overlapping exactly same markers
  const renderedSchools = new Set();

  for (const assmnt of completedAssessments) {
    const isJunction = assmnt.type === 'junction';
    const loc = assmnt.loc;
    const pct = assmnt.pct;
    const colour = assmnt.colour;
    const lineColor = getMapLineColour(pct);
    const roadName = isJunction ? (loc['junction-name'] || 'Junction') : (loc['road-name'] || 'Road Stretch');
    const schoolName = loc['school-name'] || 'School';

    const [startLat, startLng] = parseCoords(loc['start-coords']);
    const [endLat, endLng]   = parseCoords(loc['end-coords']);
    const [schoolLat, schoolLng] = parseCoords(loc['school-coords']);
    const [jLat, jLng] = parseCoords(loc['junction-coords']);

    const hasStretch = !isNaN(startLat) && !isNaN(startLng) && !isNaN(endLat) && !isNaN(endLng);
    const hasJunction = !isNaN(jLat) && !isNaN(jLng);
    const hasSchool  = !isNaN(schoolLat) && !isNaN(schoolLng);

    if (isJunction && hasJunction) {
      hasValidFeature = true;
      const circle = L.circle([jLat, jLng], {
        color: lineColor,
        fillColor: lineColor,
        fillOpacity: 0.3,
        radius: 20
      }).addTo(_leafletMap);
      circle.bindPopup(`<b>${roadName}</b><br>Safety Score: <b>${pct.toFixed(1)}%</b><br>${colour.label}`, { closeButton: false });
      
      allBounds.extend([jLat, jLng]);
      if (hasSchool) allBounds.extend([schoolLat, schoolLng]);

    } else if (!isJunction && hasStretch) {
      hasValidFeature = true;
      let routeCoords = [[startLat, startLng], [endLat, endLng]]; 
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${startLng},${startLat};${endLng},${endLat}?overview=full&geometries=polyline`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.code === 'Ok' && data.routes && data.routes[0]) {
          routeCoords = decodePolyline(data.routes[0].geometry);
        }
      } catch (e) {
        console.warn('OSRM route fetch failed:', e);
      }

      drawMapRoute(_leafletMap, routeCoords, lineColor, roadName, pct, colour);

      const dotIcon = (c) => L.divIcon({
        className: '',
        html: `<div style="background:${c};width:14px;height:14px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.4)"></div>`,
        iconAnchor: [7, 7],
      });

      L.marker([startLat, startLng], { icon: dotIcon('#3498db') }).addTo(_leafletMap).bindTooltip('Start Point');
      L.marker([endLat,   endLng],   { icon: dotIcon(lineColor)  }).addTo(_leafletMap).bindTooltip('End Point');

      allBounds.extend(routeCoords);
      if (hasSchool) allBounds.extend([schoolLat, schoolLng]);
    }

    if (hasSchool) {
      const schoolKey = `${schoolLat},${schoolLng}`;
      if (!renderedSchools.has(schoolKey)) {
        renderedSchools.add(schoolKey);
        const schoolIcon = L.divIcon({
          className: '',
          html: `<div style="font-size:22px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,.4))">🏫</div>`,
          iconAnchor: [11, 22],
        });
        L.marker([schoolLat, schoolLng], { icon: schoolIcon }).addTo(_leafletMap).bindTooltip(schoolName);
      }
    }
  }

  if (hasValidFeature) {
    if (allBounds.isValid()) {
      setTimeout(() => {
        _leafletMap.fitBounds(allBounds, { padding: [40, 40], maxZoom: 18 });
      }, 100);
    }
  } else {
    mapSection.style.display = 'none';
  }
}

// ================================================================
// MAP PICKER LOGIC
// ================================================================
let _pickerMap = null;
let _pickerMarker = null;
let _currentPickerInputId = null;
let _selectedCoords = null;

function openMapPicker(inputId, title) {
  _currentPickerInputId = inputId;
  _selectedCoords = null;
  
  const overlay = document.getElementById('map-picker-overlay');
  const titleEl = overlay.querySelector('.modal-title');
  const confirmBtn = document.getElementById('btn-confirm-picker');
  const display = document.getElementById('picker-coords-display');
  
  // Reset search
  const searchInput = document.getElementById('map-search-input');
  const searchResults = document.getElementById('map-search-results');
  if (searchInput) searchInput.value = '';
  if (searchResults) {
    searchResults.innerHTML = '';
    searchResults.classList.remove('active');
  }
  
  titleEl.textContent = 'Select ' + title;
  confirmBtn.disabled = true;
  display.textContent = 'Click on the map to drop a pin';
  
  overlay.classList.add('active');
  overlay.style.display = 'flex';
  
  setTimeout(() => {
    initPickerMap();
  }, 150);
}

function closeMapPicker() {
  const overlay = document.getElementById('map-picker-overlay');
  overlay.classList.remove('active');
  overlay.style.display = 'none';
  if (_pickerMap) {
    _pickerMap.remove();
    _pickerMap = null;
    _pickerMarker = null;
  }
}

function confirmMapSelection() {
  if (_selectedCoords && _currentPickerInputId) {
    const input = document.getElementById(_currentPickerInputId);
    if (input) {
      input.value = `${_selectedCoords.lat.toFixed(6)}, ${_selectedCoords.lng.toFixed(6)}`;
      // trigger saveCurrentSection to handle immediate assignment
      saveCurrentSection();
    }
  }
  closeMapPicker();
}

function initPickerMap() {
  const mapEl = document.getElementById('picker-map');
  mapEl.innerHTML = '';
  
  let center = [23.0225, 72.5714]; 
  let zoom = 12;
  
  if (_pickerMap) {
    _pickerMap.remove();
  }
  
  _pickerMap = L.map('picker-map', { zoomControl: true }).setView(center, zoom);
  
  L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
    attribution: '© Google Maps',
    maxZoom: 21,
  }).addTo(_pickerMap);
  
  // Try geolocation to center map
  if (navigator.geolocation && !_selectedCoords) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        // only pan if user hasn't already loaded existing coords
        if (!_selectedCoords && !_pickerMarker) {
           _pickerMap.setView([lat, lng], 15);
        }
      },
      () => {},
      { timeout: 5000 }
    );
  }

  // Pre-fill existing coords
  if (_currentPickerInputId) {
    const input = document.getElementById(_currentPickerInputId);
    if (input && input.value) {
      const parts = input.value.split(/[,\s]+/).map(s => parseFloat(s));
      if (parts.length >= 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        center = [parts[0], parts[1]];
        _selectedCoords = {lat: parts[0], lng: parts[1]};
        _pickerMap.setView(center, 16);
        placePickerMarker(center[0], center[1]);
        
        document.getElementById('picker-coords-display').textContent = `${center[0].toFixed(6)}, ${center[1].toFixed(6)}`;
        document.getElementById('btn-confirm-picker').disabled = false;
      }
    }
  }
  
  _pickerMap.on('click', function(e) {
    _selectedCoords = e.latlng;
    placePickerMarker(e.latlng.lat, e.latlng.lng);
    document.getElementById('picker-coords-display').textContent = `${e.latlng.lat.toFixed(6)}, ${e.latlng.lng.toFixed(6)}`;
    document.getElementById('btn-confirm-picker').disabled = false;
  });
}

function placePickerMarker(lat, lng) {
  if (!_pickerMarker) {
    _pickerMarker = L.marker([lat, lng]).addTo(_pickerMap);
  } else {
    _pickerMarker.setLatLng([lat, lng]);
  }
}

// Map Search using Nominatim OpenStreetMap
async function searchMapLocation() {
  const query = document.getElementById('map-search-input').value.trim();
  const resultsContainer = document.getElementById('map-search-results');
  
  if (!query) {
    resultsContainer.classList.remove('active');
    return;
  }
  
  resultsContainer.innerHTML = '<div class="search-result-item" style="color:var(--clr-muted);">Searching...</div>';
  resultsContainer.classList.add('active');

  try {
    // Esri ArcGIS Geocoding Service (Free for basic queries, excellent point of interest detail for places like schools)
    const url = `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates?f=json&singleLine=${encodeURIComponent(query)}&location=72.5714,23.0225&maxLocations=6`;
    const res = await fetch(url);
    const data = await res.json();
    
    if (data && data.candidates && data.candidates.length > 0) {
      resultsContainer.innerHTML = data.candidates.map(item => {
        const address = item.address;
        const lat = item.location.y;
        const lng = item.location.x;
        
        return `
          <div class="search-result-item" onclick="selectSearchResult(${lat}, ${lng}, '${address.replace(/'/g, "\\'")}')">
            ${address}
          </div>
        `;
      }).join('');
    } else {
      resultsContainer.innerHTML = '<div class="search-result-item" style="color:var(--clr-muted);">No results found</div>';
    }
  } catch (err) {
    console.error('Search error:', err);
    resultsContainer.innerHTML = '<div class="search-result-item" style="color:var(--clr-danger);">Search failed. Try again.</div>';
  }
}

function selectSearchResult(lat, lng, name) {
  const resultsContainer = document.getElementById('map-search-results');
  resultsContainer.classList.remove('active');
  document.getElementById('map-search-input').value = name;
  
  lat = parseFloat(lat);
  lng = parseFloat(lng);
  
  if (_pickerMap) {
    _pickerMap.setView([lat, lng], 16);
    _selectedCoords = {lat, lng};
    placePickerMarker(lat, lng);
    
    document.getElementById('picker-coords-display').textContent = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    document.getElementById('btn-confirm-picker').disabled = false;
  }
}
