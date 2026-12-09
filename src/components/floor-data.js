// The three floors of the Stratford School, traced from the school's floor maps
// ("Get to know your way around", checked 2026-10-19). Coordinates are in each map's own pixels.
// Room counts and names cross-checked against the school's iGUIDE 360° tour.
// Rooms with `info` get a glowing pin and an info card. The rest are drawn as plain shapes.

const PORTAL = 'https://webcheckout.uwaterloo.ca/sso/patron/#!/center/321';
const MEDIA = 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/resources-and-services/media-services';
const AUDIO = 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/resources-and-services/audio-lab';
const PRINT3D = 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/resources-and-services/3d-printing-stratford';

// Photo credits. School photos come from uwaterloo.ca and the school's iGUIDE 360° tour.
const SCHOOL = 'Photo: University of Waterloo Stratford School';
const TOUR360 = 'Still from the school’s 360° tour';
const VIDEO = 'Still from the school’s tour video';
const CC = { text: 'Photo: Chris Woodrich, CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:University_of_Waterloo,_Stratford_Campus,_Stratford,_Ontario,_2025-08-04_01.jpg' };

const img = (file, alt, credit = SCHOOL) => ({ src: `/images/tour/${file}`, alt, credit });

const projectRooms = {
  name: 'Project rooms',
  photos: [
    img('project-room.jpg', 'Two students working on laptops at a table in a project room with a whiteboard wall'),
    img('360-project-rooms-2.jpg', 'A row of glass-walled project rooms with red chairs on the second floor', TOUR360),
  ],
  text: 'Rooms for group work, with a TV and HDMI cable, whiteboard walls and plenty of outlets. Walk in, or reserve one on Patron Portal to be sure you get one.',
  links: [['Reserve a room', PORTAL]],
};

// Four project rooms in a row, or stacked in a column, inside one block on the map.
// `of` names the invisible group room that carries the pin and the info card.
function split(prefix, x, y, w, h, dir, of) {
  const gap = 3;
  return [0, 1, 2, 3].map((k) => dir === 'row'
    ? { id: `${prefix}${k}`, of, x: x + k * ((w + gap) / 4), y, w: (w - 3 * gap) / 4, h }
    : { id: `${prefix}${k}`, of, x, y: y + k * ((h + gap) / 4), w, h: (h - 3 * gap) / 4 });
}

export const FLOORS = [
  {
    n: 1, theme: 'sunset', w: 800, h: 521,
    title: 'Where you come in',
    summary: 'The atrium, the front desk, Media Services and Student Services.',
    outline: '45,30 380,30 380,85 750,85 750,495 45,495',
    rooms: [
      { id: 'entrance', x: 143, y: 88, w: 90, h: 40, label: 'Entrance', info: {
        name: 'Main entrance',
        photos: [{ src: '/images/tour/exterior-2025.jpg', alt: 'The Stratford School from St Patrick Street, with its checkered front, glass atrium and red brick wing', credit: CC }],
        text: '125 St Patrick St. There is an accessible entrance with automatic doors off St Patrick Street, and the elevator serves all three floors.',
        links: [['Directions', 'https://www.google.com/maps/search/?api=1&query=125%20St%20Patrick%20St%2C%20Stratford%2C%20ON']] } },
      { id: 'atrium', shape: '260,85 555,85 555,185 320,185 320,190 290,190 290,185 260,185', pin: [400, 135], label: 'Atrium', info: {
        name: 'Atrium',
        photos: [
          img('atrium.jpg', 'Students filling the atrium and its staircase during a school gathering'),
          img('360-atrium-stairs.jpg', 'The atrium staircase rising past tall windows, with checkered floor tiles', TOUR360),
        ],
        text: 'The open space you walk into, where you run into everyone between classes. The staircase climbs all three floors and doubles as seating when the whole school gathers.' } },
      { id: 'desk', x: 290, y: 190, w: 30, h: 50, info: {
        name: 'Front desk',
        photos: [img('360-front-desk.jpg', 'The front desk with WATERLOO lettered across its glass counter', TOUR360)],
        text: 'Sign out a lock here for a locker. Lockers are on all three floors.' } },
      { id: 'social1', x: 555, y: 88, w: 180, h: 82, label: 'Social space', info: {
        name: 'Social space',
        // Checked 2026-11-19 against the school's tour video (0:35), where this space is signed "Collaboration space".
        // The old photos showed the atrium, not this room.
        photos: [
          img('social-space-lounge.jpg', 'Grey lounge seating and high tables along the floor-to-ceiling windows of the first-floor social space', VIDEO),
        ],
        text: 'Tables and couches beside the tall windows, for lunch, group work and catching up. The student printer is close by in the Student Lounge (DMS 1022) and takes your WATcard.' } },
      { id: 'kitchen', x: 535, y: 185, w: 70, h: 30, label: 'Kitchen' },
      { id: 'mtg1', x: 535, y: 222, w: 50, h: 111 },
      { id: 'dms1004', x: 322, y: 197, w: 180, h: 128, label: 'DMS 1004', info: {
        name: 'DMS 1004',
        photos: [img('360-classroom.jpg', 'A long classroom with rows of tables and chairs facing a screen', TOUR360)],
        text: 'One of the big first-floor classrooms, next to the atrium.' } },
      { id: 'wc1a', x: 140, y: 232, w: 92, h: 46, label: 'WC' },
      { id: 'wc1b', x: 140, y: 288, w: 92, h: 45, label: 'WC' },
      { id: 'lift1', x: 200, y: 198, w: 32, h: 27 },
      { id: 'st1a', x: 65, y: 373, w: 45, h: 89, label: 'Stairs' },
      { id: 'st1b', x: 705, y: 373, w: 40, h: 89 },
      { id: 'services', x: 292, y: 370, w: 120, h: 92, label: 'Student Services', info: {
        name: 'Student Services',
        // From the school's tour video (1:18). The door sign reads "Student Services 1007".
        photos: [
          img('student-services-sign.jpg', 'The door sign for Student Services, room 1007, with brochure racks behind the glass', VIDEO),
        ],
        text: 'Student support lives here. Next door, the Quiet Reflection Room (DMS 1009) is a calm space to take a break, open to every faith.' } },
      { id: 'dms1009', x: 412, y: 370, w: 36, h: 55 },
      { id: 'media', x: 620, y: 373, w: 85, h: 89, label: 'Media Services', info: {
        name: 'Media Services',
        photos: [
          img('360-media-services.jpg', 'Red shelves stacked with camera bags and gear cases in Media Services', TOUR360),
          img('media-services.jpg', 'The Media Services desk with camera cases ready to lend'),
          img('3d-printing.jpg', 'A student loading a desktop 3D printer'),
        ],
        text: 'Room 1013. Borrow DSLR and mirrorless cameras, GoPros, lighting kits, audio kits, MacBooks and iPads, included with your tuition. Loans run a week and renew twice. Open weekdays 8:30 to 4:30 (Fridays to 3:00), closed 1 to 2 for lunch. 3D printing starts at $5 for up to 50 grams, then 10 cents a gram.',
        links: [['Reserve gear', PORTAL], ['Hours and rules', MEDIA], ['3D printing', PRINT3D]] } },
    ],
  },
  {
    n: 2, theme: 'sky', w: 643, h: 419,
    title: 'Where you make things',
    summary: 'Our room, the Photo Studio, the Audio Lab and eight project rooms.',
    note: 'Gender-neutral washrooms are on this floor, in DMS 2901 and 2902.',
    outline: '8,40 75,40 75,8 130,8 130,40 632,40 632,412 8,412',
    rooms: [
      { id: 'photo', x: 80, y: 40, w: 43, h: 60, info: {
        name: 'Photo Studio',
        photos: [
          img('360-photo-studio.jpg', 'The Photo Studio with a black backdrop, a green screen floor, two LED panels and a stool', TOUR360),
          img('photo-studio.jpg', 'Two studio lights facing a white turntable in front of a black backdrop'),
        ],
        text: 'Black and green backdrop curtains on rails, four paper backdrop rolls, a 3-point lighting kit and a turntable. Made for product shots, headshots and interviews.',
        links: [['Book the studio', PORTAL]] } },
      { id: 'lift2', x: 133, y: 152, w: 27, h: 21 },
      { id: 'wc2a', x: 80, y: 180, w: 68, h: 37, label: 'WC' },
      { id: 'wc2b', x: 80, y: 222, w: 68, h: 43, label: 'WC' },
      { id: 'social2', x: 187, y: 140, w: 191, h: 57, label: 'Social space' },
      // The soc's room is the far-right room of this row of four (confirmed by Samantha 2026-10-19).
      ...split('pr2a', 252, 205, 153, 57, 'row').map((r, k) => (k < 3 ? { ...r, feat: true } : { ...r, ours: true, info: {
        name: 'GBDA Society room',
        photos: [img('360-project-rooms-2.jpg', 'A row of glass-walled project rooms on the second floor', TOUR360)],
        text: 'Our home base, the far-right room in this row of second-floor project rooms. Event supplies live here between events.',
        soc: 'If you are looking for the soc, start here.' } })),
      ...split('pr2b', 430, 124, 58, 148, 'col', 'proj2b'),
      { id: 'proj2b', x: 430, y: 124, w: 58, h: 148, hit: true, pin: [459, 150], info: projectRooms },
      { id: 'dms2129', x: 507, y: 127, w: 116, h: 138, label: 'DMS 2129' },
      { id: 'audio', x: 427, y: 302, w: 68, h: 33, info: {
        name: 'Audio Lab',
        photos: [
          img('360-audio-lab.jpg', 'The Audio Lab with a keyboard, acoustic panels and a window into the recording booth', TOUR360),
          img('audio-lab.jpg', 'A student at the mixing desk while another records guitar in the booth'),
        ],
        text: 'Room 2037. A recording studio for voice overs, sound design and soundtracks, run from a Mac with a Universal Audio Apollo interface plus analogue studio gear. Watch the tutorial and pass the quiz before your first session, then book up to 2 hours at a time.',
        links: [['Book the lab', PORTAL], ['Audio Lab guide', AUDIO]] } },
      { id: 'dms2022', x: 63, y: 313, w: 120, h: 99, label: 'DMS 2022' },
      { id: 'dms2024', x: 207, y: 313, w: 126, h: 99, label: 'DMS 2024' },
      { id: 'st2a', x: 13, y: 305, w: 42, h: 80, label: 'Stairs' },
      { id: 'st2b', x: 585, y: 305, w: 40, h: 80 },
    ],
  },
  {
    n: 3, theme: 'violet', w: 643, h: 419,
    title: 'Where you get some air',
    summary: 'The collab space, more project rooms and the outdoor terrace.',
    outline: '8,25 632,25 632,392 8,392',
    rooms: [
      { id: 'lift3', x: 137, y: 135, w: 28, h: 25 },
      { id: 'wc3a', x: 88, y: 168, w: 65, h: 35, label: 'WC' },
      { id: 'wc3b', x: 88, y: 208, w: 65, h: 34, label: 'WC' },
      { id: 'proj3b', x: 205, y: 163, w: 57, h: 32 },
      { id: 'social3', x: 262, y: 172, w: 142, h: 84, label: 'Collab space', info: {
        name: 'Collab space',
        photos: [img('360-collab-space.jpg', 'Long tables and grey lounge chairs on patterned red and grey carpet', TOUR360)],
        text: 'Long tables, soft chairs and lots of light, right outside the third-floor project rooms.',
        soc: 'Our free LinkedIn headshots run up here. Grab a time slot at the laptop station in the collab space, then step onto the stairwell for your photos.' } },
      ...split('pr3', 427, 112, 58, 144, 'col', 'proj3'),
      { id: 'proj3', x: 427, y: 112, w: 58, h: 144, hit: true, info: { ...projectRooms, photos: [
        img('360-project-room-3.jpg', 'A project room with red chairs around a long table and a wall-mounted TV', TOUR360),
        projectRooms.photos[0],
      ] } },
      { id: 'rm3129', x: 505, y: 112, w: 118, h: 136, label: 'RM 3129' },
      { id: 'dms3022', x: 68, y: 286, w: 122, h: 106, label: 'DMS 3022' },
      { id: 'dms3024', x: 213, y: 286, w: 120, h: 106, label: 'DMS 3024' },
      { id: 'terrace', x: 343, y: 293, w: 147, h: 77, label: 'Terrace', info: {
        name: 'Outdoor terrace',
        photos: [img('360-terrace.jpg', 'Red Adirondack chairs and patio tables on the outdoor terrace beside a brick wall', TOUR360)],
        text: 'Red Adirondack chairs and patio tables, outside on the third floor. The best seat in the building when it is warm.' } },
      { id: 'st3a', x: 20, y: 285, w: 43, h: 80, label: 'Stairs' },
      { id: 'st3b', x: 575, y: 288, w: 42, h: 77 },
    ],
  },
];

// The school's own iGUIDE 360° walk-through. It allows embedding.
export const TOUR_360 = 'https://youriguide.com/125_st_patrick_st_stratford_on/';

// Centre point of a room, used to place its pin.
export function pinOf(r) {
  return r.pin || [r.x + r.w / 2, r.y + r.h / 2];
}
