import {CarouselCardModel} from '../types';

export const CARDS: CarouselCardModel[] = [
  {
    id: 'aerial-stories',
    label: 'Aerial Stories',
    title: 'Stories written with wind and altitude',
    description:
      'Strap into the cockpit and get a pilot-eye view of speck-sized towns, vibrant auroras, and whispered jet streams.',
    background: {
      type: 'video',
      uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    ctas: {
      primary: 'Watch the drop',
      secondary: 'View flight plan',
    },
    ctaTheme: {
      surface: '#050914',
      primaryBackground: '#f2dab6',
      primaryText: '#050914',
      secondaryBackground: 'transparent',
      secondaryText: '#f2dab6',
      secondaryBorder: 'rgba(242, 218, 182, 0.6)',
    },
  },
  {
    id: 'dawn-market',
    label: 'Dawn Market',
    title: 'Taste the city before sunrise',
    description:
      'Slip into alleyways where ceramic cups hiss, spices bloom, and every vendor knows your alias.',
    background: {
      type: 'image',
      uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80',
    },
    ctas: {
      primary: 'Book tasting',
      secondary: 'Build itinerary',
    },
    ctaTheme: {
      surface: '#1d0f09',
      primaryBackground: '#fcefe3',
      primaryText: '#1d0f09',
      secondaryBackground: 'transparent',
      secondaryText: '#fcefe3',
      secondaryBorder: 'rgba(252, 239, 227, 0.35)',
    },
  },
  {
    id: 'desert-canvas',
    label: 'Desert Canvas',
    title: 'Paint horizons with sound',
    description:
      'Install speakers in dunes, let synth pads roll with the sand, and orchestrate a sunset setlist.',
    background: {
      type: 'color',
      value: '#794622',
    },
    ctas: {
      primary: 'Start session',
      secondary: 'Send brief',
    },
    ctaTheme: {
      surface: '#140b05',
      primaryBackground: '#f6ce8f',
      primaryText: '#211002',
      secondaryBackground: '#2b1608',
      secondaryText: '#f6ce8f',
      secondaryBorder: '#f6ce8f',
    },
  },
  {
    id: 'rain-lab',
    label: 'Rain Lab',
    title: 'Prototype silence in a tropical storm',
    description:
      'Borrow sonic engineers, stack floating modules, and choreograph every droplet that dares to land.',
    background: {
      type: 'video',
      uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    ctas: {
      primary: 'Deploy crew',
      secondary: 'Share deck',
    },
    ctaTheme: {
      surface: '#04191f',
      primaryBackground: '#ebfbff',
      primaryText: '#021013',
      secondaryBackground: 'transparent',
      secondaryText: '#ebfbff',
      secondaryBorder: 'rgba(235, 251, 255, 0.5)',
    },
  },
  {
    id: 'neon-gardens',
    label: 'Neon Gardens',
    title: 'Plant synth seeds in a city greenhouse',
    description:
      'Wire bonsai to sequencers, nest fireflies in glass domes, and let neon vines score the night.',
    background: {
      type: 'video',
      uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    ctas: {
      primary: 'Tune canopy',
      secondary: 'Ping botanist',
    },
    ctaTheme: {
      surface: '#060011',
      primaryBackground: '#ffb7f5',
      primaryText: '#23022c',
      secondaryBackground: 'transparent',
      secondaryText: '#ffb7f5',
      secondaryBorder: 'rgba(255, 183, 245, 0.5)',
    },
  },
  {
    id: 'polar-echo',
    label: 'Polar Echo',
    title: 'Catch the shimmer inside an arctic vault',
    description:
      'Harvest the hum of glaciers, map auroral rebounds, and broadcast them as lullabies.',
    background: {
      type: 'image',
      uri: 'https://images.unsplash.com/photo-1508261303786-0b23482c3ddf?auto=format&fit=crop&w=1400&q=80',
    },
    ctas: {
      primary: 'Prime sensors',
      secondary: 'Chart passage',
    },
    ctaTheme: {
      surface: '#010e16',
      primaryBackground: '#d3f2ff',
      primaryText: '#011017',
      secondaryBackground: 'transparent',
      secondaryText: '#b5e9ff',
      secondaryBorder: 'rgba(181, 233, 255, 0.45)',
    },
  },
  {
    id: 'island-composer',
    label: 'Island Composer',
    title: 'Conduct a reefside writing sprint',
    description:
      'Archive shell patterns, translate tide math, and play them back to the lagoon.',
    background: {
      type: 'color',
      value: '#0f3f36',
    },
    ctas: {
      primary: 'Cue chorus',
      secondary: 'Send shells',
    },
    ctaTheme: {
      surface: '#021612',
      primaryBackground: '#85ffe0',
      primaryText: '#013228',
      secondaryBackground: '#06372d',
      secondaryText: '#85ffe0',
      secondaryBorder: '#85ffe0',
    },
  },
  {
    id: 'night-bazaar',
    label: 'Night Bazaar',
    title: 'Trade whispers inside the midnight arcade',
    description:
      'Stack velvet kiosks, remix fragrances as passwords, and reward curiosity with secret maps.',
    background: {
      type: 'video',
      uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    ctas: {
      primary: 'Open portal',
      secondary: 'Invite circle',
    },
    ctaTheme: {
      surface: '#1c030b',
      primaryBackground: '#ffbed2',
      primaryText: '#2b0913',
      secondaryBackground: 'transparent',
      secondaryText: '#ffbed2',
      secondaryBorder: 'rgba(255, 190, 210, 0.45)',
    },
  },
  {
    id: 'lumen-station',
    label: 'Lumen Station',
    title: 'Refuel on cascading photons',
    description:
      'Install prisms on the platform roof, feed arrivals a gradient tonic, and trace light in notebooks.',
    background: {
      type: 'image',
      uri: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80',
    },
    ctas: {
      primary: 'Reserve berth',
      secondary: 'Sync manifest',
    },
    ctaTheme: {
      surface: '#07020b',
      primaryBackground: '#ffc857',
      primaryText: '#231300',
      secondaryBackground: 'transparent',
      secondaryText: '#ffc857',
      secondaryBorder: 'rgba(255, 200, 87, 0.45)',
    },
  },
  {
    id: 'ember-routes',
    label: 'Ember Routes',
    title: 'Chart caravans with molten ink',
    description:
      'Melt meteor filings, pour them over parchment, and track caravans that only run in twilight.',
    background: {
      type: 'color',
      value: '#421303',
    },
    ctas: {
      primary: 'Forge stamp',
      secondary: 'Dispatch envoy',
    },
    ctaTheme: {
      surface: '#120401',
      primaryBackground: '#ff9158',
      primaryText: '#2e0500',
      secondaryBackground: '#2c0d04',
      secondaryText: '#ff9158',
      secondaryBorder: '#ff9158',
    },
  },
  {
    id: 'sky-forge',
    label: 'Sky Forge',
    title: 'Weld zeppelins at the stratosphere rim',
    description:
      'Draft hulls in contrails, temper rivets with lightning, and christen fleets midair.',
    background: {
      type: 'video',
      uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    ctas: {
      primary: 'Light furnace',
      secondary: 'Ping dock',
    },
    ctaTheme: {
      surface: '#03060f',
      primaryBackground: '#8dd9ff',
      primaryText: '#012a3f',
      secondaryBackground: 'transparent',
      secondaryText: '#8dd9ff',
      secondaryBorder: 'rgba(141, 217, 255, 0.5)',
    },
  },
  {
    id: 'subwave-lounge',
    label: 'Subwave Lounge',
    title: 'Host listening parties underwater',
    description:
      'Lower velvet booths below the tide line, route whalesong through filters, and sip brine espresso.',
    background: {
      type: 'image',
      uri: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=80',
    },
    ctas: {
      primary: 'Queue guests',
      secondary: 'Patch audio',
    },
    ctaTheme: {
      surface: '#011b2b',
      primaryBackground: '#90f1ff',
      primaryText: '#011b2b',
      secondaryBackground: 'transparent',
      secondaryText: '#90f1ff',
      secondaryBorder: 'rgba(144, 241, 255, 0.45)',
    },
  },
  {
    id: 'delta-harvest',
    label: 'Delta Harvest',
    title: 'Grow instruments in cybernetic rice fields',
    description:
      'Splice reeds with copper filaments, let marsh water tune them, and package the harvest as chords.',
    background: {
      type: 'color',
      value: '#002b12',
    },
    ctas: {
      primary: 'Plant kit',
      secondary: 'Brief growers',
    },
    ctaTheme: {
      surface: '#01130a',
      primaryBackground: '#9effa6',
      primaryText: '#01290d',
      secondaryBackground: '#043219',
      secondaryText: '#9effa6',
      secondaryBorder: '#9effa6',
    },
  },
  {
    id: 'tide-mosaic',
    label: 'Tide Mosaic',
    title: 'Sequence stories on bioluminescent tiles',
    description:
      'Arrange tidal sparks across the gulf, playback narratives with waves, and stream them live.',
    background: {
      type: 'video',
      uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    ctas: {
      primary: 'Calibrate tiles',
      secondary: 'Go live',
    },
    ctaTheme: {
      surface: '#00131c',
      primaryBackground: '#7ff6ff',
      primaryText: '#00131c',
      secondaryBackground: 'transparent',
      secondaryText: '#7ff6ff',
      secondaryBorder: 'rgba(127, 246, 255, 0.45)',
    },
  },
  {
    id: 'glacier-noir',
    label: 'Glacier Noir',
    title: 'Host a runway show underground',
    description:
      'Freeze mirrored caverns, lace outfits with obsidian lace, and light every stride with sonar.',
    background: {
      type: 'image',
      uri: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?auto=format&fit=crop&w=1400&q=80',
    },
    ctas: {
      primary: 'Stage crew',
      secondary: 'Share lookbook',
    },
    ctaTheme: {
      surface: '#050608',
      primaryBackground: '#d9ddf2',
      primaryText: '#070a1d',
      secondaryBackground: 'transparent',
      secondaryText: '#d9ddf2',
      secondaryBorder: 'rgba(217, 221, 242, 0.4)',
    },
  },
  {
    id: 'drift-theatre',
    label: 'Drift Theatre',
    title: 'Float cinema screens through fog',
    description:
      'Project films on hanging silk, tow them with kites, and let mist rewrite the endings.',
    background: {
      type: 'video',
      uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    ctas: {
      primary: 'Lift sails',
      secondary: 'Plot route',
    },
    ctaTheme: {
      surface: '#04010a',
      primaryBackground: '#f3defd',
      primaryText: '#1e0630',
      secondaryBackground: 'transparent',
      secondaryText: '#f3defd',
      secondaryBorder: 'rgba(243, 222, 253, 0.45)',
    },
  },
  {
    id: 'signal-library',
    label: 'Signal Library',
    title: 'Bind every radio call into a codex',
    description:
      'Print distress calls with metallic ink, shelve them chronologically, and lend them like novellas.',
    background: {
      type: 'color',
      value: '#1e1033',
    },
    ctas: {
      primary: 'Index logs',
      secondary: 'Open stacks',
    },
    ctaTheme: {
      surface: '#080211',
      primaryBackground: '#cbb1ff',
      primaryText: '#2e0150',
      secondaryBackground: '#190629',
      secondaryText: '#cbb1ff',
      secondaryBorder: '#cbb1ff',
    },
  },
  {
    id: 'chrome-oasis',
    label: 'Chrome Oasis',
    title: 'Build reflective dunes for wayfinding',
    description:
      'Polish wind towers, stack mirrored caravans, and guide travelers with refracted sunsets.',
    background: {
      type: 'image',
      uri: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=80',
    },
    ctas: {
      primary: 'Deploy mirrors',
      secondary: 'Brief scouts',
    },
    ctaTheme: {
      surface: '#120a05',
      primaryBackground: '#ffe0c2',
      primaryText: '#2d1200',
      secondaryBackground: 'transparent',
      secondaryText: '#ffe0c2',
      secondaryBorder: 'rgba(255, 224, 194, 0.45)',
    },
  },
  {
    id: 'solstice-circuit',
    label: 'Solstice Circuit',
    title: 'Race drones through aurora gates',
    description:
      'Hang glowing hoops above the tundra, sync them to solstice pulses, and stream the loops worldwide.',
    background: {
      type: 'video',
      uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    ctas: {
      primary: 'Prime fleet',
      secondary: 'Signal crew',
    },
    ctaTheme: {
      surface: '#020014',
      primaryBackground: '#9c95ff',
      primaryText: '#0b0635',
      secondaryBackground: 'transparent',
      secondaryText: '#9c95ff',
      secondaryBorder: 'rgba(156, 149, 255, 0.45)',
    },
  },
  {
    id: 'mirage-lanterns',
    label: 'Mirage Lanterns',
    title: 'Light festivals on nomadic barges',
    description:
      'Craft lanterns filled with desert storms, tow them upriver, and let guests adopt the glow.',
    background: {
      type: 'image',
      uri: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80',
    },
    ctas: {
      primary: 'Ignite flotilla',
      secondary: 'Send manifest',
    },
    ctaTheme: {
      surface: '#1b0500',
      primaryBackground: '#ffd06b',
      primaryText: '#5c2600',
      secondaryBackground: 'transparent',
      secondaryText: '#ffd06b',
      secondaryBorder: 'rgba(255, 208, 107, 0.45)',
    },
  },
];
