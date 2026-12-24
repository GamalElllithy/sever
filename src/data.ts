export type Product = {
  id: number
  name: string
  cat: string
  price: number
  img: string
  note: string
  span: string
  ratio: string
}

export type CartItem = { id: number; size: string; qty: number }

/** Six pieces, concept prices in euros. Nothing is sold online. */
export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Coat 01',
    cat: 'Outerwear',
    price: 2140,
    img: 'images/p-coat.jpg',
    note: 'Camel wool, cut long, one seam down the back.',
    span: 'md:col-span-7',
    ratio: 'aspect-[4/5]',
  },
  {
    id: 2,
    name: 'Jacket 02',
    cat: 'Outerwear',
    price: 1180,
    img: 'images/p-blazer.jpg',
    note: 'Bone cotton, unlined, hung from a single point.',
    span: 'md:col-span-4 md:mt-28',
    ratio: 'aspect-[3/4]',
  },
  {
    id: 3,
    name: 'Slip 03',
    cat: 'Dresses',
    price: 1680,
    img: 'images/p-dress.jpg',
    note: 'Sequin mesh on the bias, one strap left standing.',
    span: 'md:col-span-5',
    ratio: 'aspect-[3/4]',
  },
  {
    id: 4,
    name: 'Chain 04',
    cat: 'Dresses',
    price: 1420,
    img: 'images/p-chain.jpg',
    note: 'Plated links over black silk. The dress is the chain.',
    span: 'md:col-span-6 md:mt-20',
    ratio: 'aspect-[4/5]',
  },
  {
    id: 5,
    name: 'Derby 05',
    cat: 'Footwear',
    price: 760,
    img: 'images/p-derby.jpg',
    note: 'Black leather, apron seam, cut close to the floor.',
    span: 'md:col-span-5',
    ratio: 'aspect-[5/4]',
  },
  {
    id: 6,
    name: 'Loafer 06',
    cat: 'Footwear',
    price: 890,
    img: 'images/p-loafer.jpg',
    note: 'Tan calf, welt stitched, no hardware.',
    span: 'md:col-span-6 md:mt-16',
    ratio: 'aspect-[5/4]',
  },
]

export const CATS = ['All', 'Outerwear', 'Dresses', 'Footwear']
export const SIZES = ['XS', 'S', 'M', 'L', 'XL']

export type Plate = { src: string; num: string; title: string; cap: string }

/** Lookbook plates, in order. */
export const PLATES: Plate[] = [
  { src: 'images/look-01.jpg', num: '01', title: 'Backlight', cap: 'Runway, one light behind the hem.' },
  { src: 'images/look-02.jpg', num: '02', title: 'Stair', cap: 'Front row, colour held in the dress.' },
  { src: 'images/look-03.jpg', num: '03', title: 'Rail', cap: 'Backstage, the rack before the walk.' },
  { src: 'images/look-04.jpg', num: '04', title: 'Studio', cap: 'Test frame, three lights and a wall.' },
  { src: 'images/look-05.jpg', num: '05', title: 'Two rooms', cap: 'Stylist, mirror, a model holding still.' },
  { src: 'images/look-06.jpg', num: '06', title: 'Seated', cap: 'Gown in low light, held for four seconds.' },
  { src: 'images/look-07.jpg', num: '07', title: 'Plinth', cap: 'Leather, boot, one knee on the box.' },
  { src: 'images/look-08.jpg', num: '08', title: 'Line', cap: 'Black on bone, arms crossed.' },
  { src: 'images/look-09.jpg', num: '09', title: 'Window', cap: 'White silk, hard daylight.' },
  { src: 'images/look-10.jpg', num: '10', title: 'Gloves', cap: 'High fashion, no face needed.' },
]

/** Campaign plates, in order. */
export const CAMPAIGN = [
  { src: 'images/campaign-01.jpg', num: 'Plate 01', title: 'Halo', cap: 'Pleated tulle, a crown of light.' },
  { src: 'images/campaign-03.jpg', num: 'Plate 02', title: 'Frill', cap: 'Lilac ruffle, held at the waist.' },
  { src: 'images/campaign-04.jpg', num: 'Plate 03', title: 'Pair', cap: 'Two in white, backstage light.' },
  { src: 'images/campaign-05.jpg', num: 'Plate 04', title: 'Backstage', cap: 'Mirrors, pins, thirty seconds left.' },
  { src: 'images/campaign-06.jpg', num: 'Plate 05', title: 'Corridor', cap: 'Black gown, Berlin, night.' },
]

export type Credit = { file: string; photo: string; photographer: string }

/** Every photograph: Pexels photo id and contributor. Licence: Pexels Licence (free use, no attribution required). */
export const CREDITS: Credit[] = [
  { file: 'cover.jpg', photo: '41008927', photographer: 'Pexels contributor' },
  { file: 'portrait-plinth.jpg', photo: '22742255', photographer: 'Pexels contributor' },
  { file: 'portrait-seated.jpg', photo: '28344511', photographer: 'Beniam' },
  { file: 'portrait-white.jpg', photo: '31305929', photographer: 'magapls' },
  { file: 'campaign-01.jpg', photo: '13045956', photographer: 'Pexels contributor' },
  { file: 'campaign-02.jpg', photo: '9509647', photographer: 'Pexels contributor' },
  { file: 'campaign-03.jpg', photo: '13057803', photographer: 'Pexels contributor' },
  { file: 'campaign-04.jpg', photo: '16458459', photographer: 'Pexels contributor' },
  { file: 'campaign-05.jpg', photo: '33281306', photographer: 'Pexels contributor' },
  { file: 'campaign-06.jpg', photo: '18869915', photographer: 'Pexels contributor' },
  { file: 'look-01.jpg', photo: '11188303', photographer: 'Pexels contributor' },
  { file: 'look-02.jpg', photo: '1396116', photographer: 'Pexels contributor' },
  { file: 'look-03.jpg', photo: '16454905', photographer: 'Pexels contributor' },
  { file: 'look-04.jpg', photo: '37233404', photographer: 'Pexels contributor' },
  { file: 'look-05.jpg', photo: '37945790', photographer: 'Pexels contributor' },
  { file: 'look-06.jpg', photo: '27132412', photographer: 'Rony Gonzalez' },
  { file: 'look-07.jpg', photo: '38388430', photographer: 'Pexels contributor' },
  { file: 'look-08.jpg', photo: '31435674', photographer: 'Pexels contributor' },
  { file: 'look-09.jpg', photo: '17660972', photographer: 'Pollianna Bonnett' },
  { file: 'look-10.jpg', photo: '30552566', photographer: 'Anya Juárez Tenorio' },
  { file: 'p-coat.jpg', photo: '16008693', photographer: 'Pexels contributor' },
  { file: 'p-blazer.jpg', photo: '7671167', photographer: 'Pexels contributor' },
  { file: 'p-dress.jpg', photo: '18984479', photographer: 'Pexels contributor' },
  { file: 'p-chain.jpg', photo: '4716575', photographer: 'Pexels contributor' },
  { file: 'p-derby.jpg', photo: '10352336', photographer: 'Pexels contributor' },
  { file: 'p-loafer.jpg', photo: '25381178', photographer: 'Pexels contributor' },
  { file: 'mat-01.jpg', photo: '8007352', photographer: 'Pexels contributor' },
  { file: 'mat-02.jpg', photo: '7717488', photographer: 'Pexels contributor' },
  { file: 'mat-03.jpg', photo: '7946632', photographer: 'Pexels contributor' },
  { file: 'mat-04.jpg', photo: '8465934', photographer: 'Pexels contributor' },
  { file: 'atelier-01.jpg', photo: '6461085', photographer: 'Pexels contributor' },
  { file: 'atelier-02.jpg', photo: '6461086', photographer: 'Pexels contributor' },
  { file: 'atelier-03.jpg', photo: '4622423', photographer: 'Pexels contributor' },
  { file: 'atelier-04.jpg', photo: '2974110', photographer: 'Pexels contributor' },
  { file: 'studio-01.jpg', photo: '27970471', photographer: 'Pexels contributor' },
  { file: 'studio-02.jpg', photo: '33714925', photographer: 'Pexels contributor' },
  { file: 'obj-boot.jpg', photo: '9397837', photographer: 'Pexels contributor' },
  { file: 'obj-heel.jpg', photo: '27256459', photographer: 'Pexels contributor' },
]

/* ------------------------------------------------------------------ */
/* The issue: seven leaves. The visitor cuts from one to the next.     */
/* ------------------------------------------------------------------ */

export type Leaf = {
  id: string
  num: string
  label: string
  kind: 'cover' | 'statement' | 'atelier' | 'campaign' | 'collection' | 'lookbook' | 'fitting'
  img: string
  alt: string
  title: string[]
  accent?: string
  body: string
  meta: string
}

export const LEAVES: Leaf[] = [
  {
    id: 'cover',
    num: '01',
    label: 'Cover',
    kind: 'cover',
    img: 'images/cover.jpg',
    alt: 'Studio portrait in black and white: a model in a graphic striped coat, hard light from one side.',
    title: ['SÉVER'],
    body: 'Six pieces, one diagonal. Cut once, never adjusted.',
    meta: 'Issue 01 — The First Cut · AW 26',
  },
  {
    id: 'manifesto',
    num: '02',
    label: 'Manifesto',
    kind: 'statement',
    img: 'images/portrait-plinth.jpg',
    alt: 'Black and white portrait: a model resting against a pale plinth in a dark studio.',
    title: ['We do not', 'decorate.', 'We cut.'],
    accent: 'cut.',
    body: 'Every SÉVER piece begins as one diagonal drawn on paper. What the cut removes is the design; what is left has to hold on its own.',
    meta: 'House note — page 04',
  },
  {
    id: 'atelier',
    num: '03',
    label: 'The Cut',
    kind: 'atelier',
    img: 'images/atelier-01.jpg',
    alt: 'Hands marking and cutting black wool on a workbench with shears and pins.',
    title: ['One line.', 'Then the', 'whole garment.'],
    body: 'Chalk first, then the steel rule, then the shears. Everything after that is a consequence.',
    meta: 'Atelier — first fitting',
  },
  {
    id: 'campaign',
    num: '04',
    label: 'Campaign',
    kind: 'campaign',
    img: 'images/campaign-02.jpg',
    alt: 'Wide view of a runway hall: a model walking between tall dried-grass installations.',
    title: ['Shot at the', 'edge of the walk.'],
    accent: 'edge of the walk.',
    body: 'The last second backstage, the first second on the runway, and the light that sits between them.',
    meta: 'Plate 00 — Hall',
  },
  {
    id: 'collection',
    num: '05',
    label: 'Cut List',
    kind: 'collection',
    img: 'images/p-coat.jpg',
    alt: 'A camel wool coat hanging from a black arc rail against a pale wall.',
    title: ['Collection 01', '— six cuts'],
    accent: '— six cuts',
    body: 'Concept house, concept prices. Reserve a fitting and the piece is cut to you.',
    meta: 'Six pieces · nothing is sold online',
  },
  {
    id: 'lookbook',
    num: '06',
    label: 'In Motion',
    kind: 'lookbook',
    img: 'images/look-01.jpg',
    alt: 'Runway frame: a model in a beaded gown under a bank of stage lights.',
    title: ['Ten frames', 'between fittings.'],
    accent: 'between fittings.',
    body: 'Backstage, front row, and the seconds nobody photographs.',
    meta: 'Ten plates — step through them below',
  },
  {
    id: 'fitting',
    num: '07',
    label: 'Atelier',
    kind: 'fitting',
    img: 'images/studio-01.jpg',
    alt: 'Two stylists working on a model in a bright studio, rails of clothes behind.',
    title: ['Reserve', 'a fitting.'],
    body: 'Two fittings per piece: the first in toile, the second in cloth. Measurements are taken once and kept.',
    meta: 'Private fittings, by appointment',
  },
]
