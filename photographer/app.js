/* ---------- things to change ----------
   VIDEOS: loop is the short silent clip on the page. Paste a Vimeo or YouTube link into link, and a Watch button appears.
   PRICE:  a is the first hour, b is each hour after.
   Photos: every shoot has a folder in photographer/. 12.webp is the big one, 12-s.webp the small one. */
const VIDEOS = [
  { name: 'The mini-doc', line: '59 seconds. The whole day, in order.', loop: 'doc', link: '' },
  {
    name: 'The trailer',
    line: '49 seconds. Black and white, and one orange shirt.',
    loop: 'trailer',
    link: '',
  },
  { name: 'The brand film', line: '53 seconds. Clean pages and big words.', loop: 'brand', link: '' },
];
const PRICE = [
    {
      id: 'Photography',
      line: 'Edited photos of the event: guests, speakers, the room and the moments in between.',
      a: 200,
      b: 150,
    },
    {
      id: 'Photo & Video',
      line: 'Everything in Photography, plus video for recap reels, social clips and highlights from the night.',
      a: 250,
      b: 180,
    },
  ],
  MAIL = 'senhuang.cai9h@gmail.com';
/* every shoot: name, date, line, and its photos as [number, width divided by height, what is in it] */
const S = {
  draft: {
    n: 'Founder Draft',
    d: 'June 5, 2026',
    l: 'Philadelphia and New York founders pitch for one very tall trophy.',
    k: 'events',
    p: [
      ['10', 1.4995, 'Arms up, all together'],
      ['12', 1.4995, 'Two founders and a very tall trophy'],
      ['11', 1.4995, 'The front row, all smiles'],
      ['19', 0.6669, 'The trophy gets a kiss'],
      ['17', 1.4995, 'Three people, one trophy'],
      ['15', 1.4995, 'The whole group'],
    ],
  },
  worn: {
    n: 'Worn Hacks',
    d: 'November 20, 2026',
    l: 'A hackathon for smart glasses. Somebody brought a red robe.',
    k: 'events',
    p: [
      ['12', 1.4995, 'The red robe on the escalators'],
      ['04', 1.4995, 'The glasses made them laugh'],
      ['07', 0.6669, 'Two thumbs up'],
      ['14', 1.4995, 'They just won'],
      ['13', 1.4995, 'The team photo they wanted'],
      ['05', 1.4995, 'Trying the smart glasses'],
    ],
  },
  tennis: {
    n: 'The Net Society',
    d: 'September 1, 2026',
    l: 'The US Open on a screen, watched from between the jackets.',
    k: 'events',
    p: [
      ['16', 1.5009, 'The group on the stairs'],
      ['14', 1.4995, 'Watching the match'],
      ['07', 1.4995, 'A smile in the leather chair'],
      ['10', 1.4995, 'Between the jackets'],
      ['13', 0.6669, 'Waiting in an armchair'],
      ['06', 1.4995, 'Writing by a small gold lamp'],
    ],
  },
  roots: {
    n: 'Roots Above',
    d: 'August 12, 2026',
    l: 'A workshop on women’s health and hormones, at WTHN.',
    k: 'events',
    p: [
      ['04', 1.4995, 'A laugh in a red dress'],
      ['07', 1.4995, 'Two people laughing by the wall'],
      ['08', 1.4995, 'Listening, and smiling'],
      ['16', 0.6669, 'A hug'],
      ['06', 1.4995, 'Deep in a conversation'],
      ['15', 1.4995, 'Three in a row'],
      ['21', 1.4995, 'The doctor explains, with both hands'],
      ['22', 1.4995, 'The doctor on a stool, the room takes notes'],
      ['24', 1.4995, 'The talk, seen from the side'],
      ['23', 1.4995, 'The host speaks to the room'],
      ['25', 1.4995, 'The doctor and the host, side by side'],
    ],
  },
  hired: {
    n: 'Get Hired Hack',
    d: 'October 10, 2026',
    l: 'A full room, a lot of pizza and one very calm dog.',
    k: 'events',
    p: [
      ['10', 1.4995, 'Pizza for everyone, seen from above'],
      ['02', 1.4995, 'Arms wide open'],
      ['17', 1.4995, 'Three people, one joke'],
      ['04', 1.4995, 'The calm dog'],
      ['19', 1.4995, 'The team photo'],
      ['03', 1.4995, 'A smile under a cap'],
    ],
  },
  claude: {
    n: 'Claude in Finance',
    d: 'September 13, 2026',
    l: 'A Claude Community New York meetup, in a bar that glows.',
    k: 'events',
    p: [
      ['13', 1.4995, 'A big smile'],
      ['10', 1.4995, 'Talking in the purple light'],
      ['16', 1.4995, 'A smile in the dark'],
      ['09', 1.4995, 'Listening closely'],
      ['14', 0.6669, 'Two badges, two smiles'],
      ['08', 1.4995, 'Two guests by the bar'],
    ],
  },
  fin: {
    n: 'Agentic Finance Hack',
    d: 'December 5, 2026',
    l: 'A hackathon for AI and money, in a loft in New York.',
    k: 'events',
    p: [
      ['03', 1.4995, 'The best laugh of the morning'],
      ['01', 1.4995, 'Old friends at the door'],
      ['06', 1.4995, 'Phones up, all at once'],
      ['09', 1.4995, 'Finger guns'],
      ['10', 1.4995, 'Listening hard'],
      ['15', 1.4995, 'One instant print'],
    ],
  },
  rocket: {
    n: 'Rocket Mixer',
    d: 'July 9, 2026',
    l: 'A morning panel with one question: can we patent AI?',
    k: 'events',
    p: [
      ['14', 1.4995, 'The whole panel, on stage'],
      ['06', 1.4995, 'Sharing a joke'],
      ['16', 1.4995, 'A thumbs up from the back'],
      ['17', 0.6669, 'A pink dress in the crowd'],
      ['05', 1.4995, 'Hello, nice to meet you'],
      ['08', 1.4995, 'Coffee and a big laugh'],
    ],
  },
  velric: {
    n: 'Velric Hiring Summit',
    d: 'April 2, 2026',
    l: 'A panel on hiring and leadership, and the selfies after.',
    k: 'events',
    p: [
      ['10', 1.4995, 'The selfie after the panel'],
      ['03', 1.4995, 'Front row'],
      ['15', 1.4995, 'A red beret'],
      ['16', 1.4995, 'Three suits, three smiles'],
      ['18', 0.6669, 'Pizza break'],
      ['06', 1.4995, 'The panel'],
    ],
  },
  mad: {
    n: 'Madison Avenue',
    d: 'December 11, 2026',
    l: 'A media and advertising hackathon at Project Farmhouse.',
    k: 'events',
    p: [
      ['22', 1.5009, 'A big laugh at the front table'],
      ['21', 1.5009, 'Everybody after the hackathon, thumbs up'],
      ['12', 1.4995, 'Three in a row, laughing'],
      ['23', 1.5009, 'Everyone at the table listens'],
      ['24', 1.5009, 'A full room, looking at the stage'],
      ['09', 0.6669, 'A smile in a green fleece'],
      ['04', 1.5009, 'A laugh before the talk'],
      ['14', 1.4995, 'Arms wide open on stage'],
      ['02', 1.4995, 'Looking at the plants through the glass'],
    ],
  },
  seed: {
    n: 'Co-Found or Go Solo?',
    d: 'December 15, 2026',
    l: 'A founders’ night by SeedLegals. A dog came too.',
    k: 'events',
    p: [
      ['21', 1.5009, 'The speaker smiles at the room'],
      ['22', 1.5009, 'A good conversation before the talk'],
      ['14', 1.4995, 'Three friends laughing'],
      ['23', 1.5009, 'Explaining it with both hands'],
      ['24', 1.5009, 'Hands up, telling a story'],
      ['12', 1.4995, 'The dog came too'],
      ['06', 1.4995, 'A blue sweater and a big smile'],
      ['15', 1.4995, 'Looking up and smiling'],
      ['05', 1.4995, 'Dinner and a smile'],
      ['11', 1.4995, 'Listening closely'],
    ],
  },
  roof: {
    n: 'Rooftop Mixer',
    d: 'August 26, 2025',
    l: 'A summer evening right under the Empire State Building.',
    k: 'events',
    p: [
      ['07', 1.4995, 'Four friends on the roof'],
      ['05', 0.75, 'Two smiles under the Empire State Building'],
      ['09', 0.75, 'Two friends, one big grin'],
      ['03', 0.75, 'The crowd and the tower'],
      ['06', 0.75, 'Three friends and the whole skyline'],
    ],
  },
  coffee: {
    n: 'The World’s Borough Bookshop',
    d: 'September 6, 2025',
    l: 'Marigolds and paper on a sidewalk in Jackson Heights.',
    k: 'events',
    p: [
      ['07', 1.4995, 'Everyone in front of the bookshop'],
      ['03', 0.6669, 'Marigolds on the table'],
      ['13', 0.6669, 'Getting the table ready'],
      ['09', 1.4995, 'Snacks at a sidewalk table'],
      ['01', 1.4995, 'Five people by the green banner'],
    ],
  },
  pitch: {
    n: 'Founder Pitch Night',
    d: 'December 11, 2025',
    l: 'Founders, microphones and a lot of brick.',
    k: 'events',
    p: [
      ['06', 1.4995, 'Three on the white couch'],
      ['01', 1.4995, 'Two microphones'],
      ['13', 1.4995, 'A laugh against the brick'],
      ['15', 1.4995, 'Pizza, and a hand in the air'],
      ['08', 1.4995, 'Three friends, one points at the camera'],
      ['05', 1.4995, 'Talking on the couch'],
    ],
  },
  cocktail: {
    n: 'Cocktail Mixer',
    d: 'March 27, 2026',
    l: 'The bartender, the guests and one selfie.',
    k: 'events',
    p: [
      ['02', 1.4995, 'The bartender'],
      ['10', 1.4995, 'Three at the bar'],
      ['04', 1.4995, 'One selfie'],
      ['17', 1.4995, 'The whole group'],
      ['11', 1.4995, 'Two at the bar'],
    ],
  },
  wednesday: {
    n: 'Wednesday Mixer',
    d: 'November 5, 2025',
    l: 'Leather jackets and cherry blossoms, indoors, in November.',
    k: 'events',
    p: [
      ['20', 1.5009, 'Two peace signs under the cherry blossoms'],
      ['09', 1.4995, 'Two friends in purple and gray'],
      ['13', 1.4995, 'By the flowers'],
      ['07', 1.4995, 'Two peace signs'],
      ['11', 1.4995, 'Two friends by the bar'],
    ],
  },
  summer: {
    n: 'Summer Mixer',
    d: 'August 12, 2026',
    l: 'A bar lit like honey.',
    k: 'events',
    p: [
      ['07', 1.4995, 'A smile in the amber light'],
      ['08', 1.4995, 'Behind the bar'],
      ['09', 1.4995, 'Two friends by the gold wall'],
      ['10', 1.4995, 'A quiet look'],
      ['12', 0.6669, 'A portrait in the dark'],
    ],
  },
  'columbia-sipa': {
    n: 'Columbia, SIPA',
    d: 'May 10, 2026',
    l: 'From Alma Mater to the last word on the blackboard.',
    k: 'grads',
    p: [
      ['01', 0.6669, 'A cap held up next to the Alma Mater statue'],
      ['02', 0.6669, 'Sitting under Alma Mater'],
      ['03', 1.4995, 'A blue cap raised in front of the library'],
      ['04', 1.25, 'Resting on the library wall'],
      ['05', 0.6669, 'Leaning on a column'],
      ['06', 0.6669, 'Cap up between the columns'],
      ['07', 1.4995, 'Goodbye SIPA, written on the blackboard'],
      ['08', 1.4995, 'A close, warm smile'],
      ['09', 1.4995, 'Chin on her hand at a wooden table'],
      ['10', 1.4995, 'Holding out the cap by the SIPA sign'],
      ['11', 1.4995, 'Reading in a leather armchair'],
      ['12', 0.6669, 'On a warm wooden staircase'],
      ['13', 0.6669, 'Reading, from above'],
      ['14', 1.4995, 'On the grass by a bronze sculpture'],
      ['15', 0.6669, 'A quick run past the sculpture'],
      ['16', 1.4995, 'High above Amsterdam Avenue'],
      ['17', 0.6669, 'A blue cap and a smile'],
      ['18', 0.6669, 'Down the library steps, cap in the air'],
      ['19', 0.6669, 'Alone on a stone bench'],
    ],
  },
  'nyu-stern': {
    n: 'NYU Stern',
    d: 'May 15, 2026',
    l: 'One graduate, one proud family and Washington Square.',
    k: 'grads',
    p: [
      ['07', 0.6669, 'The cap flies at the arch'],
      ['01', 0.6669, 'The cap in the air at Bobst Library'],
      ['02', 1.4995, 'The family in front of Bobst Library'],
      ['03', 1.4995, 'Talking on a park bench'],
      ['04', 1.4995, 'The family puts the cap on him'],
      ['05', 1.4995, 'Two on a bench with flowers'],
      ['06', 0.6669, 'Sitting at the Washington Square arch'],
      ['08', 1.4995, 'The family at the arch'],
      ['09', 1.4995, 'A cap held up under the arch'],
      ['10', 1.4995, 'Crossing the street, a yellow taxi behind'],
      ['11', 1.4995, 'The family in the mews'],
      ['12', 1.4995, 'Laughing with flowers in the mews'],
      ['13', 0.6669, 'She tries on his cap'],
      ['14', 0.6669, 'At the gate of the mews'],
      ['15', 1.4995, 'Two women in sunglasses look up'],
      ['16', 1.4995, 'On the bench at NYU Stern'],
      ['17', 0.6669, 'A walk past the congratulations sign'],
      ['18', 0.6669, 'At Bleecker Street station'],
    ],
  },
  'nyu-tandon': {
    n: 'NYU Tandon',
    d: 'May 17, 2026',
    l: 'Purple gowns and red sculptures in downtown Brooklyn.',
    k: 'grads',
    p: [
      ['04', 0.6669, 'The cap goes up between the trees'],
      ['01', 1.4995, 'Trying on the cap with a phone as a mirror'],
      ['02', 0.6669, 'In front of the red sculpture'],
      ['03', 1.4995, 'A hood gets straightened'],
      ['05', 1.4995, 'Three people, two gowns'],
      ['06', 0.6669, 'A gown in the wind'],
      ['07', 0.6669, 'A smile by a green wall'],
      ['08', 0.6669, 'On the escalator'],
      ['09', 1.4995, 'A candid moment from behind'],
      ['10', 1.4995, 'A hug under the purple banners'],
      ['11', 0.6669, 'The gown opened wide behind two friends'],
      ['12', 1.4995, 'A wave at the NYU wall'],
      ['13', 1.4995, 'Laughing on the sofa'],
      ['14', 1.4995, 'Three friends indoors'],
      ['15', 1.4995, 'On the glass stairs'],
      ['16', 0.6669, 'A cap in the air by the red sculpture'],
      ['17', 0.6669, 'Red wall, purple gown'],
      ['18', 1.4995, 'Sitting on the brownstone steps'],
      ['19', 1.4995, 'Peace signs on the steps'],
    ],
  },
  'columbia-dumbo': {
    n: 'Columbia, in Dumbo',
    d: 'May 19, 2026',
    l: 'A blue gown, a toy lion and a surprise with flowers.',
    k: 'grads',
    p: [
      ['09', 0.6669, 'The cap goes up between the brick buildings'],
      ['01', 0.6669, 'Flowers and the Manhattan Bridge'],
      ['02', 0.6669, 'Down on the cobblestones'],
      ['03', 0.6669, 'A toy lion on her head'],
      ['04', 0.6669, 'Hand in hand with a man in a purple gown'],
      ['05', 1.4995, 'A surprise with flowers'],
      ['06', 0.6669, 'A kiss under the bridge'],
      ['07', 0.6669, 'The gown swings out'],
      ['08', 0.6669, 'Holding white flowers'],
      ['10', 1.4995, 'On the rocks by the water'],
      ['11', 1.4995, 'Laughing, hand in hand'],
      ['12', 0.6669, 'A cap full of flowers under the arch'],
      ['13', 1.4995, 'The cap goes on'],
      ['14', 0.6669, 'Yellow flowers and the lion'],
      ['15', 1.4995, 'Cap, hair and bridge'],
      ['16', 0.6669, 'Holding the cap in the wind'],
      ['17', 0.6669, 'A golden smile'],
      ['18', 0.6669, 'Walking on the boardwalk'],
      ['19', 0.6669, 'The lion under the string lights'],
      ['20', 0.6669, 'The lion takes a picture'],
    ],
  },
  fordham: {
    n: 'Fordham',
    d: 'May 16, 2026',
    l: 'The whole day: the walk, the handshake and grandma’s thumbs up.',
    k: 'grads',
    p: [
      ['18', 0.6669, 'A maroon stole flies into the air'],
      ['01', 0.6669, 'A graduate in a maroon stole looks up'],
      ['02', 0.6669, 'Walking under the trees in cap and gown'],
      ['03', 1.4995, 'Two graduates, one pointing at the camera'],
      ['04', 0.6669, 'A black cap held against a maroon stole'],
      ['05', 0.6669, 'Graduates in the lobby'],
      ['06', 1.4995, 'The diploma, handed over in front of a red curtain'],
      ['07', 1.4995, 'Rows of graduates, one of them smiling'],
      ['08', 1.4995, 'Holding up the scroll in the dark hall'],
      ['09', 1.4995, 'A handshake and a laugh'],
      ['10', 0.6669, 'At the podium'],
      ['11', 1.4995, 'The family on stage with balloons'],
      ['12', 1.4995, 'A friend, a balloon and flowers'],
      ['13', 1.4995, 'Three friends point at the camera'],
      ['14', 0.6669, 'Grandma gives two thumbs up'],
      ['15', 0.6669, 'Sitting on the chapel steps with flowers'],
      ['16', 1.4995, 'A family of five on the lawn'],
      ['17', 1.4995, 'A grin in sunglasses'],
    ],
  },
  couple: {
    n: 'A couple in Dumbo',
    d: 'May 18, 2026',
    l: 'Hand in hand from the bridge to the carousel to one quiet bench.',
    k: 'people',
    p: [
      ['18', 1.4995, 'A kiss on a bench, red light in front'],
      ['14', 1.4995, 'A kiss at the carousel'],
      ['09', 0.6669, 'A dance under the trees'],
      ['02', 1.4995, 'Hand in hand, looking back'],
      ['08', 0.6669, 'Hands over his eyes'],
      ['12', 0.6669, 'A kiss at the bridge'],
      ['01', 0.6669, 'By a brick wall in the sun'],
      ['03', 0.6669, 'Close together under the bridge'],
      ['04', 1.4995, 'Seen through a café window'],
      ['05', 1.4995, 'Leaning in behind the glass'],
      ['06', 0.6669, 'A hug by the window'],
      ['07', 0.6669, 'A kiss on the cheek and a coffee'],
      ['10', 0.6669, 'Lifted off the ground'],
      ['11', 1.4995, 'A look under the arch'],
      ['13', 0.6669, 'A pose at the carousel'],
      ['15', 1.4995, 'Over his shoulder'],
      ['16', 1.4995, 'On the grass'],
      ['17', 1.4995, 'A path between the trees'],
      ['19', 0.6669, 'Laughing behind white flowers'],
      ['20', 0.6669, 'A look over the flowers'],
    ],
  },
  portraits: {
    n: 'Portraits in Dumbo',
    d: 'May 16, 2026',
    l: 'One afternoon by the water, and the sun was on our side.',
    k: 'people',
    p: [
      ['19', 1.4995, 'On a bench, red lights in front'],
      ['11', 0.6669, 'Lit from behind by the sun'],
      ['02', 0.6669, 'A smile on the street'],
      ['15', 1.4995, 'At the carousel'],
      ['10', 0.6669, 'Wind in her hair'],
      ['12', 1.4995, 'Laughing under the arch'],
      ['01', 0.6669, 'Laughing at the railing'],
      ['03', 1.4995, 'By a brick wall'],
      ['04', 0.6669, 'Laughing in the street'],
      ['05', 1.4995, 'Looking up'],
      ['06', 1.4995, 'On the grass under the bridge'],
      ['07', 1.4995, 'A hand in her hair'],
      ['08', 1.4995, 'An arm up toward the bridge'],
      ['09', 0.6669, 'On the rocks'],
      ['13', 1.4995, 'Framed by a brick arch'],
      ['14', 1.4995, 'Golden light on the pier'],
      ['16', 0.6669, 'A pose on the boardwalk'],
      ['17', 1.4995, 'White flowers in the garden'],
      ['18', 0.6669, 'Reaching for the camera'],
      ['20', 0.6669, 'Between the garden lights'],
    ],
  },
  actor: {
    n: 'An actor’s portfolio',
    d: 'May 28, 2026',
    l: 'One performer, one afternoon, seven very different people.',
    k: 'people',
    p: [
      ['01', 0.6669, 'Singing on the steps, one arm up, skirt wide open'],
      ['02', 0.6669, 'A straight, serious look over a colorful scarf'],
      ['03', 0.6669, 'Glasses and a dark green shirt, calm and sure'],
      ['04', 0.6669, 'Sunglasses, leaning on a column'],
      ['05', 0.6669, 'A big laugh, one hand in her hair'],
      ['06', 0.6669, 'Thinking on the steps, chin on her hand'],
      ['07', 0.6669, 'The skirt takes off in a turn'],
      ['08', 0.6669, 'Head back, both arms up, singing'],
      ['09', 0.6669, 'A warm smile under the trees'],
      ['10', 0.6669, 'A hand up against the sun'],
      ['11', 0.6669, 'Sunglasses and a green shirt, not impressed'],
      ['12', 0.6669, 'Gold earrings and an easy smile'],
      ['13', 0.6669, 'Walking straight at the camera'],
      ['14', 0.6669, 'A laugh by a white wall'],
      ['15', 0.6669, 'A hand behind her ear, a small smile'],
      ['16', 0.6669, 'A big smile in a navy sweater'],
    ],
  },
  birthday: {
    n: 'A 27th birthday',
    d: 'October 24, 2026',
    l: 'From the first drink to the candles.',
    k: 'people',
    p: [
      ['06', 1.4995, 'A story at the bar'],
      ['19', 1.4995, 'Here comes the cake'],
      ['10', 1.5009, 'Three friends and a secret'],
      ['15', 1.4995, 'The loudest laugh at the bar'],
      ['12', 0.6669, 'Flowers and a drink'],
      ['08', 0.6669, 'Reaching for the chandelier'],
    ],
  },
  headshots: {
    n: 'Headshots',
    d: '',
    l: 'By a brick wall, in your office, or with the skyline behind you.',
    k: 'people',
    p: [
      ['60', 0.6669, 'A headshot by a brick wall'],
      ['21', 0.6669, 'A headshot in a blue suit'],
      ['22', 0.6669, 'A headshot in front of the skyline'],
      ['05', 0.6669, 'A headshot in a conference room'],
    ],
  },
};
/* ---------- helpers ---------- */
const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)],
  clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  still = matchMedia('(prefers-reduced-motion:reduce)').matches,
  mouse = matchMedia('(hover:hover) and (pointer:fine)').matches,
  phone = () => innerWidth < 900,
  ONE = !!$('#d-draft');
const store = (k, v) => {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch (e) {
    return null;
  }
};
const RAW = {},
  URLS = {},
  blob = (b, t) => {
    const s = atob(b),
      a = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
    return URL.createObjectURL(new Blob([a], { type: t }));
  };
/* the address of a photo. f is shoot/number, z is 's' for the small one */
function pic(f, z) {
  if (!ONE) return `photographer/${f}${z === 's' ? '-s' : ''}.webp`;
  if (!URLS[f]) {
    const [e, n] = f.split('/');
    RAW[e] = RAW[e] || JSON.parse($('#d-' + e).textContent);
    URLS[f] = blob(RAW[e][n], 'image/webp');
  }
  return URLS[f];
}
const lazy = new IntersectionObserver(
    (x) =>
      x.forEach((q) => {
        if (q.isIntersecting) {
          lazy.unobserve(q.target);
          q.target.src = pic(q.target.dataset.src);
        }
      }),
    { rootMargin: '1100px 400px' },
  ),
  watch = (e) => $$('img[data-src]:not([src])', e).forEach((i) => lazy.observe(i));
const info = (f) => {
  const [e, n] = f.split('/'),
    s = S[e],
    i = s.p.findIndex((p) => p[0] === n);
  return { s, i, id: e, a: s.p[i][1], t: s.p[i][2] };
};
/* site/count.js listens to this, for the numbers on pikacai.com/result */
const tell = (t, d) => dispatchEvent(new CustomEvent(t, { detail: d }));
const layer = () => (vw.open ? vw : al.open ? al : document.body);
let sT;
const say = (t) => {
  const s = $('#say');
  layer().append(s);
  s.textContent = t;
  s.offsetWidth;
  s.classList.add('on');
  clearTimeout(sT);
  sT = setTimeout(() => s.classList.remove('on'), 2200);
};
const vw = $('#vw'),
  al = $('#al');
/* ---------- sound: small, soft, and only after a click ---------- */
const snd = (() => {
  let ac,
    out,
    nb,
    on = store('pika-sound');
  on = on === null ? 1 : +on;
  const ok = () => on && ac && ac.state === 'running';
  const wake = () => {
    if (!on) return;
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      ac = new C();
      out = ac.createGain();
      out.gain.value = 0.62;
      const k = ac.createDynamicsCompressor();
      k.threshold.value = -20;
      out.connect(k);
      k.connect(ac.destination);
      nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state !== 'running') ac.resume();
  };
  const env = (g, at, a, t, v) => {
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(Math.max(v, 0.0002), at + a);
    g.gain.exponentialRampToValueAtTime(0.0001, at + t);
  };
  const tone = (f, { to, t = 0.1, v = 0.15, a = 0.003, w = 'sine', d = 0 } = {}) => {
    const at = ac.currentTime + d,
      s = ac.createOscillator(),
      g = ac.createGain();
    s.type = w;
    s.frequency.setValueAtTime(f, at);
    if (to) s.frequency.exponentialRampToValueAtTime(to, at + t);
    env(g, at, a, t, v);
    s.connect(g);
    g.connect(out);
    s.start(at);
    s.stop(at + t + 0.03);
  };
  const hiss = (f, { to, t = 0.05, v = 0.15, q = 1.2, a = 0.002, d = 0, k = 'bandpass' } = {}) => {
    const at = ac.currentTime + d,
      s = ac.createBufferSource(),
      b = ac.createBiquadFilter(),
      g = ac.createGain();
    s.buffer = nb;
    b.type = k;
    b.Q.value = q;
    b.frequency.setValueAtTime(f, at);
    if (to) b.frequency.exponentialRampToValueAtTime(to, at + t);
    env(g, at, a, t, v);
    s.connect(b);
    b.connect(g);
    g.connect(out);
    s.start(at, Math.random() * 0.4);
    s.stop(at + t + 0.03);
  };
  const F = {
    /* mirror up, shutter, mirror down */
    shutter() {
      hiss(1500, { t: 0.03, v: 0.34, q: 0.7 });
      tone(170, { to: 75, t: 0.05, v: 0.3 });
      hiss(3900, { t: 0.016, v: 0.2, q: 0.8, d: 0.052 });
      hiss(1200, { t: 0.04, v: 0.26, q: 0.7, d: 0.098 });
      tone(130, { to: 62, t: 0.06, v: 0.22, d: 0.098 });
    },
    /* the lever that moves the film to the next frame */
    wind() {
      for (let i = 0; i < 5; i++)
        hiss(2100 + i * 170, { t: 0.013, v: 0.11 + i * 0.012, q: 3.5, d: i * 0.024 });
      tone(330, { to: 210, t: 0.05, v: 0.09, w: 'triangle', d: 0.13 });
      hiss(1500, { t: 0.022, v: 0.16, q: 1, d: 0.13 });
    },
    /* grease pencil on film */
    pencil() {
      hiss(2500, { to: 3500, t: 0.15, v: 0.17, q: 1.1, a: 0.03 });
      hiss(3300, { to: 2300, t: 0.17, v: 0.14, q: 1.1, a: 0.04, d: 0.15 });
      hiss(2600, { to: 3400, t: 0.13, v: 0.11, q: 1.1, a: 0.03, d: 0.33 });
    },
    rub() {
      hiss(1900, { to: 1300, t: 0.18, v: 0.24, q: 0.8, a: 0.03 });
    },
    paper() {
      hiss(750, { to: 2700, t: 0.2, v: 0.13, q: 0.55, a: 0.05 });
      hiss(4200, { t: 0.03, v: 0.05, q: 0.7, d: 0.17 });
      tone(120, { to: 80, t: 0.05, v: 0.1, d: 0.18 });
    },
    tick(p = 0.5) {
      hiss(2700 + p * 900, { t: 0.02, v: 0.3, q: 2 });
      tone(470 + p * 330, { t: 0.07, v: 0.13, w: 'triangle' });
    },
    stamp() {
      tone(190, { to: 85, t: 0.09, v: 0.3 });
      hiss(900, { t: 0.05, v: 0.2, q: 0.7 });
      hiss(2600, { t: 0.02, v: 0.08, d: 0.02 });
    },
    tear() {
      for (let i = 0; i < 16; i++)
        hiss(2300 + Math.random() * 2100, { t: 0.03, v: 0.07 + Math.random() * 0.06, q: 1.4, d: i * 0.021 });
      hiss(1100, { t: 0.06, v: 0.12, q: 0.8, d: 0.34 });
    },
    glass() {
      tone(1870, { t: 0.34, v: 0.12 });
      tone(3105, { t: 0.22, v: 0.05 });
      hiss(5200, { t: 0.014, v: 0.12 });
    },
  };
  addEventListener('pointerdown', wake, true);
  addEventListener('keydown', wake, true);
  const b = $('#sb'),
    m = $('#sm'),
    show = () => {
      m.textContent = on ? 'Sound is on' : 'Sound is off';
      m.setAttribute('aria-pressed', !!on);
      b.classList.toggle('off', !on);
      b.setAttribute('aria-pressed', !!on);
      b.setAttribute('aria-label', on ? 'Sound is on. Turn it off' : 'Sound is off. Turn it on');
      b.title = on ? 'Sound is on' : 'Sound is off';
    };
  b.onclick = m.onclick = () => {
    on = on ? 0 : 1;
    store('pika-sound', on);
    show();
    say(on ? 'Sound on' : 'Sound off');
    if (on) {
      wake();
      setTimeout(() => api.shutter(), 80);
    }
  };
  show();
  const api = new Proxy(F, {
    get:
      (o, k) =>
      (...a) => {
        try {
          if (ok()) o[k](...a);
          else if (on && ac) ac.resume().then(() => ok() && o[k](...a));
        } catch (e) {}
      },
  });
  return api;
})();
/* ---------- a circle drawn by hand, in the size of the thing it goes around ---------- */
function ring(w, h, s = 1) {
  const r = (k) => {
      const x = Math.sin(s * 12.9898 + k * 78.233) * 43758.5453;
      return x - Math.floor(x) - 0.5;
    },
    o = Math.min(9, h * 0.08),
    X = (v) => (v * (w + 2 * o) - o + r(v * 9 + 1) * 4).toFixed(1),
    Y = (v) => (v * (h + 2 * o) - o + r(v * 7 + 3) * 4).toFixed(1);
  const d = `M${X(0.3)} ${Y(0.02)}C${X(0.72)} ${Y(-0.03)} ${X(1.01)} ${Y(0.12)} ${X(1)} ${Y(0.5)}C${X(0.99)} ${Y(0.9)} ${X(0.7)} ${Y(1.01)} ${X(0.44)} ${Y(1)}C${X(0.12)} ${Y(0.99)} ${X(-0.01)} ${Y(0.82)} ${X(0)} ${Y(0.46)}C${X(0.01)} ${Y(0.12)} ${X(0.26)} ${Y(0.01)} ${X(0.62)} ${Y(0.045)}`;
  return `<svg class="ci" aria-hidden="true" style="--l:${Math.round((w + h) * 2.3)}"><path d="${d}"/></svg>`;
}
/* photos a visitor has circled, remembered in this browser */
let CIR = [];
try {
  CIR = JSON.parse(store('pika-photos') || '[]').filter((f) => {
    const [e, n] = f.split('/');
    return S[e] && S[e].p.some((p) => p[0] === n);
  });
} catch (x) {}
const pencil =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.500-5.500L16.500 3.500l4 4L9.500 18.500zM14 6l4 4"/></svg>',
  glassI =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><circle cx="10.500" cy="10.500" r="7"/><path d="M15.800 15.800L21 21"/></svg>';
const pill = (b, f) => {
  const o = CIR.includes(f);
  b.setAttribute('aria-pressed', o);
  b.innerHTML = pencil + (o ? 'Circled' : 'Circle it');
};
function circle(f) {
  const on = !CIR.includes(f);
  CIR = on ? [...CIR, f] : CIR.filter((x) => x !== f);
  store('pika-photos', JSON.stringify(CIR));
  paint();
  on ? snd.pencil() : snd.rub();
  if (on) tell('pika-photo', f + ' circled');
  say(on ? 'Circled. It goes with your ticket.' : 'Circle removed');
}
function bookRing() {
  const b = $('.bk');
  $('.ci', b)?.remove();
  b.insertAdjacentHTML('beforeend', ring(b.offsetWidth, b.offsetHeight, 4));
}
function paint() {
  $('#hn').textContent = CIR.length || '';
  bookRing();
  $$('[data-k]').forEach((e, i) => {
    const o = CIR.includes(e.dataset.k),
      c = e.querySelector(':scope>.ci');
    if (o && (!c || c.dataset.w != e.offsetWidth)) {
      c?.remove();
      e.insertAdjacentHTML('beforeend', ring(e.offsetWidth, e.offsetHeight, i + 2));
      e.lastElementChild.dataset.w = e.offsetWidth;
      e.offsetWidth;
    }
    if (c || o) e.classList.toggle('cd', o);
  });
  $$('.pc[data-p]').forEach((b) => pill(b, b.dataset.p));
  if (vw.open) pill($('[data-c]', vw), VL[VN]);
  lens.forget();
  drawPicks();
  ticket();
}
/* ---------- magnifier ---------- */
const lens = (() => {
  const L = $('#lp0'),
    inn = L.firstElementChild,
    mt = $('#mgt'),
    ms = $('#mgs');
  let page = mouse && store('pika-lens') !== '0',
    big = false,
    host = null,
    x = -1,
    y = -1,
    raf = 0,
    touch = false,
    told = 0;
  const Z = () => (vw.open ? 1.9 : 2.2),
    on = () => (vw.open ? big : page && !al.open);
  const find = (t) =>
    t && t.closest && !t.closest('.pc,.ar,.vb,.all')
      ? vw.open
        ? t.closest('.big')
        : t.closest('.mo,.hs')
      : null;
  const copy = (h) => {
    if (h._c) return h._c;
    const c = h.cloneNode(true);
    c.removeAttribute('id');
    $$('.pc', c).forEach((n) => n.remove());
    $$('img', c).forEach((i) => {
      i.loading = 'eager';
      if (i.dataset.src && !i.src) i.src = pic(i.dataset.src);
    });
    c.style.width = h.offsetWidth + 'px';
    c.style.height = h.offsetHeight + 'px';
    c.style.translate = 'none';
    c.style.margin = '0';
    c.inert = true;
    return (h._c = c);
  };
  const put = () => {
    raf = 0;
    if (!host) return;
    const r = host.getBoundingClientRect(),
      z = Z(),
      s = L.offsetWidth / 2,
      up = touch ? -s - 46 : 0;
    L.style.transform = `translate(${x - s}px,${y - s + up}px)`;
    inn.style.transform = `translate(${s - (x - r.left) * z}px,${s - (y - r.top) * z}px) scale(${z})`;
  };
  const hide = () => {
      host = null;
      L.classList.remove('on');
    },
    show = (h) => {
      if (h !== host) {
        host = h;
        const c = copy(h);
        if (inn.firstChild !== c) inn.replaceChildren(c);
        layer().append(L);
      }
      L.classList.add('on');
      if (!told && !vw.open) {
        told = 1;
        say('Magnifier on. Press M to turn it off');
      }
      if (!raf) raf = requestAnimationFrame(put);
    };
  const go = (t) => {
    const h = on() ? find(t) : null;
    h ? show(h) : hide();
  };
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      touch = false;
      x = e.clientX;
      y = e.clientY;
      go(e.target);
    },
    { passive: true },
  );
  addEventListener(
    'scroll',
    () => {
      if (x >= 0 && !touch && page && !vw.open) go(document.elementFromPoint(x, y));
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', hide);
  const st = $('.st', vw);
  st.addEventListener('pointerdown', (e) => {
    if (!big || e.pointerType === 'mouse' || !find(e.target)) return;
    touch = true;
    x = e.clientX;
    y = e.clientY;
    show($('.big', vw));
    st.setPointerCapture(e.pointerId);
  });
  st.addEventListener('pointermove', (e) => {
    if (!big || e.pointerType === 'mouse' || !host) return;
    x = e.clientX;
    y = e.clientY;
    if (!raf) raf = requestAnimationFrame(put);
  });
  ['pointerup', 'pointercancel'].forEach((k) =>
    st.addEventListener(k, (e) => {
      if (e.pointerType !== 'mouse') hide();
    }),
  );
  const draw = () => {
    document.documentElement.classList.toggle('glass', vw.open ? big : page);
    ms.textContent = page
      ? 'Move over a photo to look closer. Click it to see it full size.'
      : 'Click a photo to see it full size.';
    mt.textContent = page ? 'Turn off the magnifier' : 'Turn on the magnifier';
    const b = $('[data-m]', vw);
    b.innerHTML = glassI + 'Magnifier';
    b.setAttribute('aria-pressed', big);
    st.style.touchAction = big ? 'none' : '';
  };
  const flip = () => {
    if (vw.open) {
      big = !big;
      say(big ? (mouse ? 'Move over the photo' : 'Drag on the photo') : 'Magnifier off');
    } else {
      page = !page;
      store('pika-lens', page ? 1 : 0);
      say(page ? 'Magnifier on' : 'Magnifier off');
    }
    snd.glass();
    draw();
    if (!on()) hide();
  };
  mt.onclick = flip;
  draw();
  addEventListener('keydown', (e) => {
    if (
      (e.key === 'm' || e.key === 'M') &&
      mouse &&
      !vw.open &&
      !al.open &&
      !e.metaKey &&
      !e.ctrlKey &&
      !/INPUT|TEXTAREA/.test(e.target.tagName)
    )
      flip();
  });
  return {
    hide,
    flip,
    draw,
    get big() {
      return big;
    },
    forget() {
      $$('.mo,.hs,.big').forEach((h) => (h._c = null));
      hide();
    },
  };
})();
/* ---------- the stack of prints at the top ---------- */
{
  const k = $('#stk'),
    ord = $$('.pn', k).sort((a, b) => a.dataset.i - b.dataset.i),
    R = [
      [-1.3, 0, 0],
      [1.9, 1, 1],
      [-2.7, -0.8, 1.7],
      [0.8, 0.2, 1],
    ];
  let busy = 0,
    hold = 0,
    seen = 1,
    T;
  const at = (n) => {
      const r = R[Math.min(n, 3)];
      return `translate(${r[1]}cqw,${r[2]}cqw) rotate(${r[0]}deg)`;
    },
    lay = () =>
      ord.forEach((e, n) => {
        e.style.zIndex = 10 - n;
        e.style.transform = at(n);
        e.ariaHidden = n > 0;
        e.classList.toggle('f0', !n);
        e.style.pointerEvents = n ? 'none' : '';
      });
  const next = () => {
    if (busy) return;
    busy = 1;
    const e = ord[0];
    if (still) {
      ord.push(ord.shift());
      lay();
      busy = 0;
      return;
    }
    const out = 'translate(56cqw,-5cqw) rotate(8deg)';
    e.style.zIndex = 12;
    e.animate([{ transform: at(0) }, { transform: out }], {
      duration: 300,
      easing: 'cubic-bezier(.45,0,.75,.5)',
      fill: 'forwards',
    }).onfinish = (v) => {
      ord.push(ord.shift());
      lay();
      v.target.cancel();
      e.animate([{ transform: out }, { transform: e.style.transform }], {
        duration: 400,
        easing: 'cubic-bezier(.2,.8,.2,1)',
      }).onfinish = () => (busy = 0);
    };
  };
  const run = () => {
      clearInterval(T);
      T = setInterval(() => {
        if (!hold && seen && !document.hidden && !still && !vw.open && !al.open) next();
      }, 3600);
    },
    hand = () => {
      snd.paper();
      next();
      run();
    };
  lay();
  run();
  $('#nx').onclick = hand;
  k.addEventListener('click', (e) => {
    if (e.target.closest('.pn')) hand();
  });
  k.addEventListener('mouseenter', () => (hold = 1));
  k.addEventListener('mouseleave', () => (hold = 0));
  new IntersectionObserver((x) => (seen = x[0].isIntersecting)).observe(k);
  let sx = null;
  k.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
  k.addEventListener(
    'touchend',
    (e) => {
      if (sx !== null && Math.abs(e.changedTouches[0].clientX - sx) > 40) hand();
      sx = null;
    },
    { passive: true },
  );
}
/* ---------- full size ---------- */
let VL = [],
  VN = 0;
function open(list, n, el) {
  VL = list;
  if (!vw.open) {
    vw.showModal();
    lock();
    try {
      history.pushState({ ...(history.state || {}), v: 1 }, '');
    } catch (e) {}
  }
  lens.draw();
  snd.shutter();
  at(n, el);
  tell('pika-photo', VL[VN]);
}
function at(n, el) {
  const N = VL.length;
  VN = n = (n + N) % N;
  const f = VL[n],
    q = info(f),
    st = $('.st', vw),
    b = $('.big', vw),
    i = $('img', b),
    a = q.a,
    m = phone(),
    pad = m ? 9 : 14,
    mw = st.clientWidth - (m ? 24 : 190) - 2 * pad,
    mh = st.clientHeight - (m ? 96 : 30) - 2 * pad,
    w = Math.min(mw, mh * a, 1500),
    h = w / a;
  b.style.padding = pad + 'px';
  b.style.width = w + 2 * pad + 'px';
  b.style.height = h + 2 * pad + 'px';
  i.alt = q.t;
  if (ONE) i.src = pic(f);
  else {
    i.src = pic(f, 's');
    const g = new Image();
    g.onload = () => {
      if (VL[VN] === f) i.src = g.src;
    };
    g.src = pic(f);
    [n + 1, n - 1].forEach((k) => {
      new Image().src = pic(VL[(k + N) % N]);
    });
  }
  b._c = null;
  lens.hide();
  $('.vh .tp', vw).textContent = q.s.n;
  $('.vh p', vw).textContent = (m ? '' : q.t + '. ') + `Photo ${n + 1} of ${N}`;
  pill($('[data-c]', vw), f);
  if (!still) {
    if (el) {
      const r = el.getBoundingClientRect(),
        z = b.getBoundingClientRect(),
        k = r.width / z.width;
      b.animate(
        [
          {
            transform: `translate(${r.left + r.width / 2 - (z.left + z.width / 2)}px,${r.top + r.height / 2 - (z.top + z.height / 2)}px) scale(${k})`,
          },
          { transform: 'none' },
        ],
        { duration: 360, easing: 'cubic-bezier(.2,.9,.25,1)' },
      );
    } else i.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 190 });
  }
}
const step = (d) => {
    snd.wind();
    at(VN + d);
    tell('pika-photo', VL[VN] + ' next');
  },
  lock = () => (document.documentElement.style.overflow = vw.open || al.open ? 'hidden' : ''),
  tidyV = () => {
    document.body.append($('#lp0'), $('#say'));
    lens.hide();
    lens.draw();
    lock();
  },
  hideV = () => {
    vw.close();
    tidyV();
  },
  closeV = () => {
    if (history.state && history.state.v) history.back();
    else hideV();
  };
vw.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('[data-x]') || t.matches('.st')) closeV();
  else if (t.closest('[data-c]')) circle(VL[VN]);
  else if (t.closest('[data-m]')) lens.flip();
  else if (t.closest('.l')) step(-1);
  else if (t.closest('.r')) step(1);
});
vw.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeV();
});
/* a browser can also close it by itself, on a second Esc for example */
vw.addEventListener('close', tidyV);
vw.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'c' || e.key === 'C') circle(VL[VN]);
  if (e.key === 'm' || e.key === 'M') lens.flip();
});
{
  let x = null;
  const s = $('.st', vw);
  s.addEventListener(
    'touchstart',
    (e) => {
      x = e.touches.length === 1 && !lens.big && !e.target.closest('button') ? e.touches[0].clientX : null;
    },
    { passive: true },
  );
  s.addEventListener(
    'touchend',
    (e) => {
      if (x === null) return;
      const d = e.changedTouches[0].clientX - x;
      if (Math.abs(d) > 44) step(d < 0 ? 1 : -1);
      x = null;
    },
    { passive: true },
  );
}
/* photos on the page */
$('main').addEventListener('click', (e) => {
  const c = e.target.closest('.pc');
  if (c) {
    circle(c.dataset.p);
    return;
  }
  const a = e.target.closest('[data-al]');
  if (a) {
    e.preventDefault();
    openA(a.dataset.al);
    return;
  }
  const k = e.target.closest('[data-k]');
  if (k) {
    const q = info(k.dataset.k);
    open(
      q.s.p.map((p) => q.id + '/' + p[0]),
      q.i,
      k,
    );
  }
});
/* ---------- one shoot, all the photos ---------- */
/* puts the photos in rows that fill the width. Nothing is cropped */
function rows(ar, W, T, g) {
  const n = ar.length,
    B = [0],
    F = [0];
  for (let j = 1; j <= n; j++) {
    B[j] = 1e9;
    let s = 0;
    for (let i = j - 1; i >= 0 && j - i < 9; i--) {
      s += ar[i];
      const h = (W - g * (j - i - 1)) / s,
        c = B[i] + (h / T - 1) ** 2 * (h > T ? 1.5 : 1);
      if (c < B[j]) {
        B[j] = c;
        F[j] = i;
      }
    }
  }
  const o = [];
  for (let j = n; j > 0; j = F[j]) o.unshift([F[j], j]);
  return o;
}
let AI = '';
function drawA() {
  const s = S[AI],
    g = $('.jg', al),
    W = g.clientWidth,
    gap = phone() ? 8 : 14,
    T = phone() ? 230 : clamp(innerHeight * 0.5, 340, 470);
  g.innerHTML = rows(
    s.p.map((p) => p[1]),
    W,
    T,
    gap,
  )
    .map(
      ([i, j]) =>
        `<div class="rw">${s.p
          .slice(i, j)
          .map((p) => {
            const f = AI + '/' + p[0],
              w = Math.round(T * p[1] * 1.15);
            return `<button class="fr" style="--a:${p[1]}" data-k="${f}" aria-label="Open photo: ${p[2]}"><img ${ONE ? `data-src="${f}"` : `src="${pic(f, 's')}" srcset="${pic(f, 's')} ${p[1] > 1 ? 760 : 466}w, ${pic(f)} ${p[1] > 1 ? 1600 : 1067}w" sizes="${w}px" loading="lazy"`} alt="${p[2]}" draggable="false"></button>`;
          })
          .join('')}</div>`,
    )
    .join('');
  watch(g);
  paint();
}
function showA(id) {
  AI = id;
  tell('pika-album', id);
  const s = S[id],
    g = Object.keys(S).filter((k) => S[k].k === 'grads'),
    n = s.k === 'grads' ? g[(g.indexOf(id) + 1) % g.length] : '';
  $('.ah .tp', al).textContent = s.n;
  $('.ah p', al).innerHTML = (s.d ? `<b>${s.d}</b>` : '') + `${s.p.length} photos`;
  $('.af', al).innerHTML =
    (n ? `<button class="bt" data-n="${n}">Next: ${S[n].n}</button>` : '') +
    `<button class="bt o" data-b="${s.k === 'grads' ? 'Graduation' : ''}">Book a date</button>`;
  if (!al.open) al.showModal();
  lens.hide();
  al.scrollTop = 0;
  lock();
  drawA();
}
function openA(id) {
  const was = al.open;
  showA(id);
  snd.paper();
  try {
    history[was ? 'replaceState' : 'pushState']({ a: id }, '', S[id].k === 'grads' ? '#' + id : '');
  } catch (e) {}
}
const tidyA = () => {
    tell('pika-album', '');
    document.body.append($('#say'));
    lock();
    paint();
  },
  hideA = () => {
    al.close();
    tidyA();
  },
  closeA = () => {
    if (history.state && history.state.a) history.back();
    else {
      hideA();
      try {
        history.replaceState(null, '', location.pathname + location.search);
      } catch (e) {}
    }
  };
al.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeA();
});
al.addEventListener('close', tidyA);
al.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('[data-x]')) closeA();
  else if (t.closest('[data-n]')) openA(t.closest('[data-n]').dataset.n);
  else if (t.closest('[data-b]')) {
    const v = t.closest('[data-b]').dataset.b;
    if (v && !F.name) {
      F.name = v;
      ticket();
    }
    closeA();
    setTimeout(() => $('#prices').scrollIntoView(), 60);
  } else {
    const k = t.closest('[data-k]');
    if (k) {
      const q = info(k.dataset.k);
      open(
        q.s.p.map((p) => q.id + '/' + p[0]),
        q.i,
        k,
      );
    }
  }
});
/* the Back button closes the photo or the shoot, not the page */
addEventListener('popstate', (e) => {
  const s = e.state || {};
  if (vw.open && !s.v) hideV();
  if (al.open && !s.a) hideA();
  else if (!al.open && s.a && S[s.a]) showA(s.a);
});
/* ---------- video ---------- */
{
  const embed = (l) => {
    let m;
    if ((m = l.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)))
      return `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe>`;
    if ((m = l.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
      return `<iframe src="https://player.vimeo.com/video/${m[1]}?autoplay=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Video"></iframe>`;
    return `<video src="${l}" controls autoplay playsinline></video>`;
  };
  $('#vd').innerHTML = VIDEOS.map((v, i) => {
    const t = v.link ? 'button' : 'div';
    return `<div><${t} class="gt" data-i="${i}"${v.link ? ` aria-label="Watch ${v.name}"` : ''}><video class="lp" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"${ONE ? '' : ` poster="photographer/video/${v.loop}.webp"`}></video>${v.link ? '<span class="pl"><svg viewBox="0 0 24 28" fill="currentColor" aria-hidden="true"><path d="M2 2.500v23a1.500 1.500 0 0 0 2.300 1.300l18-11.500a1.500 1.500 0 0 0 0-2.600L4.300 1.200A1.500 1.500 0 0 0 2 2.500z"/></svg>Watch</span>' : ''}</${t}><p class="vt"><b>${v.name}</b>${v.line}</p></div>`;
  }).join('');
  let L;
  const load = (v) => {
    if (v.src) return;
    const k = VIDEOS[v.closest('.gt').dataset.i].loop;
    if (ONE) {
      L = L || JSON.parse($('#d-loops').textContent);
      v.src = blob(L[k], 'video/mp4');
    } else v.src = `photographer/video/${k}.mp4`;
  };
  /* loops play only while you can see them, and stay still if you asked for less motion */
  const see = new IntersectionObserver(
    (x) =>
      x.forEach((q) => {
        const v = q.target;
        if (q.isIntersecting) {
          load(v);
          if (!still) v.play().catch(() => {});
        } else v.pause();
      }),
    { rootMargin: '120px' },
  );
  $$('.lp').forEach((v) => {
    v.muted = true;
    see.observe(v);
  });
  $$('button.gt').forEach(
    (b) =>
      (b.onclick = () => {
        if (b.classList.contains('go')) return;
        b.classList.add('go');
        snd.shutter();
        b.insertAdjacentHTML('beforeend', embed(VIDEOS[b.dataset.i].link));
      }),
  );
}
/* ---------- tickets ---------- */
let HR = 2,
  CH = 0;
const F = { name: '', date: '', where: '', more: '' };
try {
  Object.assign(F, JSON.parse(sessionStorage.getItem('pika-ticket') || '{}'));
} catch (x) {}
const cost = (p) => p.a + p.b * (HR - 1),
  usd = (n) => '$' + n.toLocaleString('en-US'),
  day = (d) =>
    d
      ? new Date(d + 'T12:00').toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })
      : '';
const bars = (t) => {
  let h = 7;
  const o = [];
  for (let i = 0; i < 46; i++) {
    h = (h * 31 + t.charCodeAt(i % Math.max(1, t.length)) + i * 7) % 9973;
    o.push(`<i style="width:${1 + (h % 4)}px;margin-right:${1 + ((h >> 3) % 3)}px"></i>`);
  }
  return o.join('');
};
$('#tk').innerHTML = PRICE.map(
  (p, i) =>
    `<article class="t" data-t="${i}"><div class="m"><h3>${p.id.replace('&', '&amp;')}</h3><p class="d">${p.line}</p><div class="bl"><label>What is it?<input data-f="name" placeholder="A launch, a graduation" autocomplete="off" maxlength="60"></label><label>Date<input data-f="date" type="date"></label><label>Where<input data-f="where" placeholder="Venue or area" autocomplete="off" maxlength="60"></label><label>Anything else<input data-f="more" placeholder="A speech, a cake, a dog" autocomplete="off" maxlength="160"></label></div><p class="pz"><b class="q"><i style="font-style:normal"></i></b><span></span></p><button class="co">Choose this one</button></div><div class="s"><p>First hour<b>${usd(p.a)}</b></p><p>Each hour after<b>${usd(p.b)}</b></p><div class="bc" aria-hidden="true"></div></div></article>`,
).join('');
const roll = (el, to) => {
  const a = +(el.dataset.v || 0);
  el.dataset.v = to;
  if (still || !a) {
    el.textContent = usd(to);
    return;
  }
  const t0 = performance.now(),
    f = () => {
      if (+el.dataset.v !== to) return;
      const k = clamp((performance.now() - t0) / 280);
      el.textContent = usd(Math.round((a + (to - a) * k) / 10) * 10);
      if (k < 1) requestAnimationFrame(f);
    };
  f();
};
function text() {
  const p = PRICE[CH],
    l = ['Hi Pika,', '', `I’d like to book ${p.id} for ${HR} hours.`, ''];
  if (F.name) l.push('What: ' + F.name);
  if (F.date) l.push('Date: ' + day(F.date));
  if (F.where) l.push('Where: ' + F.where);
  if (F.more) l.push('Anything else: ' + F.more);
  l.push(`Price: ${usd(cost(p))}, before travel`);
  if (CIR.length) {
    const g = {};
    CIR.forEach((f) => {
      const q = info(f);
      (g[q.s.n] = g[q.s.n] || []).push(q.i + 1);
    });
    l.push('', 'Photos I circled:');
    Object.entries(g)
      .slice(0, 14)
      .forEach(([e, n]) => l.push(`${e}: ${n.sort((a, b) => a - b).join(', ')}`));
  }
  return l.join('\n');
}
function ticket() {
  if (!$('.t')) return;
  $('#ho').textContent = HR + ' hours';
  $('#hm').disabled = HR <= 2;
  $('#hp').disabled = HR >= 12;
  $('#tk').style.setProperty('--c1', CH ? '1fr' : '1.720fr');
  $('#tk').style.setProperty('--c2', CH ? '1.720fr' : '1fr');
  $$('.t').forEach((t, i) => {
    t.classList.toggle('ch', i === CH);
    roll($('.pz i', t), cost(PRICE[i]));
    {
      const q = $('.pz .q', t),
        w = q.offsetWidth + 24,
        h = q.offsetHeight + 22;
      $('.ci', q)?.remove();
      q.insertAdjacentHTML(
        'beforeend',
        ring(w, h, i + 6).replace('style="', 'style="width:' + w + 'px;height:' + h + 'px;'),
      );
    }
    $('.pz span', t).textContent = `for ${HR} hours, before travel`;
    $('.bc', t).innerHTML = bars(PRICE[i].id + HR + F.name + F.date + F.where + F.more);
  });
  $$('[data-f]').forEach((x) => {
    if (x.value !== F[x.dataset.f]) x.value = F[x.dataset.f];
    x.classList.toggle('has', !!x.value);
  });
  const s = `${PRICE[CH].id}${F.name ? ', ' + F.name : ''}${F.date ? ', ' + day(F.date) : ''}`;
  $('#se').href = `mailto:${MAIL}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(text())}`;
}
$('#hm').onclick = () => {
  HR = Math.max(2, HR - 1);
  snd.tick(HR / 12);
  ticket();
};
$('#hp').onclick = () => {
  HR = Math.min(12, HR + 1);
  snd.tick(HR / 12);
  ticket();
};
$('#tk').addEventListener('click', (e) => {
  const t = e.target.closest('.t');
  if (t && +t.dataset.t !== CH) {
    CH = +t.dataset.t;
    snd.stamp();
    ticket();
    say(PRICE[CH].id + ' chosen');
  }
});
$('#tk').addEventListener('input', (e) => {
  const f = e.target.dataset.f;
  if (f) {
    F[f] = e.target.value;
    try {
      sessionStorage.setItem('pika-ticket', JSON.stringify(F));
    } catch (x) {}
    ticket();
  }
});
$('#cp').onclick = async () => {
  const t = text();
  try {
    await navigator.clipboard.writeText(t);
  } catch (x) {
    const a = document.createElement('textarea');
    a.value = t;
    document.body.append(a);
    a.select();
    document.execCommand('copy');
    a.remove();
  }
  snd.stamp();
  $('#cp').textContent = 'Copied';
  say('Copied. Paste it into a message to me.');
  setTimeout(() => ($('#cp').textContent = 'Copy it instead'), 2400);
};
$('#se').addEventListener('click', () => {
  snd.tear();
  if (!still)
    $$('.t.ch .s').forEach((s) =>
      s.animate(
        [
          { transform: 'none', transformOrigin: '0 0' },
          { transform: 'rotate(7deg) translate(10px,16px)', transformOrigin: '0 0' },
          { transform: 'none', transformOrigin: '0 0' },
        ],
        { duration: 900, easing: 'cubic-bezier(.3,0,.2,1)' },
      ),
    );
  say('Opening your email');
});
function drawPicks() {
  const p = $('#pk');
  if (!CIR.length) {
    p.innerHTML = '<h3>Circle the photos you like on the way down. They go along with your ticket.</h3>';
    return;
  }
  p.innerHTML = `<h3>${CIR.length === 1 ? 'One photo' : CIR.length + ' photos'} you circled. I’ll get the list with your ticket.</h3><ul>${CIR.map(
    (f, i) => {
      const q = info(f);
      return `<li><button data-u="${f}" aria-label="Remove: ${q.t}" title="Remove"><img ${ONE ? 'data-src="' + f + '"' : 'src="' + pic(f, 's') + '"'} style="aspect-ratio:${q.a}" alt="${q.t}">${ring(Math.round(110 * q.a), 110, i + 3)}</button></li>`;
    },
  ).join('')}</ul>`;
  watch(p);
}
$('#pk').addEventListener('click', (e) => {
  const b = e.target.closest('[data-u]');
  if (b) circle(b.dataset.u);
});
/* ---------- header ---------- */
{
  const hd = $('#hd'),
    mn = $('#mn'),
    links = $$('nav a', hd),
    secs = links.map((a) => $(a.hash)),
    shut = () => {
      hd.classList.remove('op');
      mn.setAttribute('aria-expanded', false);
      mn.textContent = 'Menu';
    };
  mn.onclick = () => {
    const o = hd.classList.toggle('op');
    mn.setAttribute('aria-expanded', o);
    mn.textContent = o ? 'Close' : 'Menu';
  };
  links.forEach((a) => a.addEventListener('click', shut));
  $('.bk').addEventListener('click', shut);
  let t = 0;
  const f = () => {
    t = 0;
    const z = $('#video').getBoundingClientRect(),
      fo = $('#contact').getBoundingClientRect().top;
    hd.classList.toggle('on', scrollY > 30);
    hd.classList.toggle('dk', z.top < 80 && fo > 40);
    let c = -1;
    secs.forEach((s, i) => {
      if (s.getBoundingClientRect().top < innerHeight * 0.45) c = i;
    });
    if (fo < innerHeight * 0.45) c = -1;
    links.forEach((a, i) => a.classList.toggle('cu', i === c));
  };
  addEventListener(
    'scroll',
    () => {
      if (!t) {
        t = 1;
        requestAnimationFrame(f);
      }
    },
    { passive: true },
  );
  f();
  let W = innerWidth,
    rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      f();
      if (vw.open) at(VN);
      if (innerWidth === W) return;
      W = innerWidth;
      shut();
      if (al.open) drawA();
      else paint();
    }, 140);
  });
}
watch(document);
paint();
document.fonts.ready.then(() => {
  bookRing();
  ticket();
});
/* a link straight to one graduation, such as photographer.html#nyu-stern */
{
  const id = location.hash.slice(1);
  if (S[id] && S[id].k === 'grads') showA(id);
}
