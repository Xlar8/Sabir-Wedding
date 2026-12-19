/* ------------------------------------------------------------------
   EVERYTHING EDITABLE LIVES HERE: names, events, family, contacts,
   music and gallery images.
------------------------------------------------------------------- */

export const COUPLE = { groom: 'Sabir Khan', bride: 'Tayyaba' }

// Place your audio in /public/audio/ and set the file name here.
// If the file is missing the site simply hides the music button.
export const MUSIC = { src: 'audio/WI%20audio.mp3', volume: 0.55 }

// All times are Asia/Kolkata (IST, UTC+05:30)
export const EVENTS = {
  nikah: {
    key: 'nikah',
    title: 'Nikah',
    arabic: 'النكاح',
    intro: 'Together with our families, we request the honour of your presence at the Nikah ceremony of',
    weekday: 'Thursday',
    dateLabel: '21 January 2027',
    hijri: '12 Shaban 1448 Hijri',
    time: 'After Namaz-e-Maghrib',
    countdownTarget: '2027-01-21T00:00:00+05:30',
    countdownEnd: '2027-01-22T00:00:00+05:30',
    venue: 'Moon Light Marriage Hall',
    addressLines: ['Plot No. 58, Opp. Deonar Police Station,', 'Gautam Nagar, Govandi (West),', 'Mumbai – 400043.'],
    mapsUrl: 'https://share.google/RlrV8OMr6qHuDtWuw',
    shareText: 'You are warmly invited to the Nikah of Sabir Khan & Tayyaba.',
  },
  walima: {
    key: 'walima',
    title: 'Walima',
    arabic: 'الوليمة',
    intro: 'Together with our families, we request the honour of your presence at the Walima celebration of',
    weekday: 'Friday',
    dateLabel: '22 January 2027',
    hijri: '13 Shaban 1448 Hijri',
    time: null, // timing not confirmed – intentionally not shown
    countdownTarget: '2027-01-22T20:00:00+05:30',
    countdownEnd: '2027-01-23T00:00:00+05:30',
    venue: 'Jogle Marriage Hall',
    addressLines: ['Plot No. 54, Near Deonar Police Station,', 'Govandi, Mumbai – 400043.'],
    mapsUrl: 'https://share.google/7RGHtGLakFfbSdOVn',
    shareText: 'You are warmly invited to the Walima of Sabir Khan & Tayyaba.',
  },
}

export const FAMILY = {
  blessingsOf: ['Mohammed Ahmed Khan', 'Sahir Sayyed'],
  invitedBy: ['Inayat Khan', 'Dastagir Khan', 'Sameer Khan', 'Shaikh Mohd. Aslam', 'Bilal Shaikh', 'Hassan Nadaf', 'Relatives & Friends'],
}

export const CONTACTS = [
  { name: 'Mohammed Khan', display: '97027 07113', tel: '+919702707113' },
  { name: 'Sameer Khan', display: '96194 72601', tel: '+919619472601' },
]

/* Gallery: each tile is an illustrated scene by default.
   To use a real photograph instead, add  image: 'images/your-photo.jpg'
   (put the file in /public/images/). */
export const GALLERY = [
  { kind: 'arch', caption: 'Mughal arches' },
  { kind: 'geometry', caption: 'Islamic geometry' },
  { kind: 'lanterns', caption: 'Lantern light' },
  { kind: 'door', caption: 'Carved doors' },
  { kind: 'floral', caption: 'Floral details' },
  { kind: 'courtyard', caption: 'Courtyard colonnade' },
]
