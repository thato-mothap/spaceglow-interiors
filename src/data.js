// ============================================================
// EDIT THIS FILE to add or change work. No other code needed.
// Photos go in /public/images, videos in /public/videos.
// To add a photo: drop it in public/images, then add one line
// img('your-file.jpg', 'short description') to the right category.
// ============================================================

export const contact = {
  name: 'Spaceglow Interiors',
  phone: '068 249 2286',
  tel: '+27682492286',
  whatsapp: 'https://wa.me/27682492286?text=Hi%20Spaceglow%20Interiors%2C%20I%27d%20like%20a%20quote',
  email: 'menzizaza399@gmail.com',
  areas: 'Across South Africa, depending on location and availability.',
}

const img = (file, alt) => ({ src: `/images/${file}`, alt })

export const categories = [
  {
    slug: 'ceilings',
    title: 'Ceilings',
    blurb: 'Stepped plaster drops, panelled ceilings, cornices and recessed lighting.',
    cover: '/images/ceiling-1.jpg',
    items: [
      img('ceiling-1.jpg', 'Panelled ceiling with gold trim and decorative cornice'),
      img('ceiling-2.jpg', 'Stepped white ceiling with recessed ledges'),
      img('ceiling-3.jpg', 'Lounge with slatted feature ceiling and pendant lights'),
      img('ceiling-4.jpg', 'Layered box ceiling with panel inserts'),
      img('ceiling-5.jpg', 'Drop ceiling with blue LED strip lighting'),
    ],
  },
  {
    slug: 'tv-stands',
    title: 'TV Stands & Mounting',
    blurb: 'Built-in entertainment walls with shelving, LED lighting and hidden wiring.',
    cover: '/images/tvstand-after.jpg',
    beforeAfter: {
      before: '/images/tvstand-before.jpg',
      after: '/images/tvstand-after.jpg',
      labels: ['Before', 'After'],
      caption: 'Timber framing on the bare wall, then the finished entertainment unit.',
    },
    items: [
      img('tvstand-after.jpg', 'Finished curved TV unit with blue LED lighting'),
      img('tvstand-before.jpg', 'Timber frame going up for the TV unit'),
      img('tvstand-3.jpg', 'Stepped TV wall with built-in speaker niches'),
    ],
  },
  {
    slug: 'kitchens',
    title: 'Kitchen Units',
    blurb: 'Fitted kitchens built to the room, from the first measurement to the last handle.',
    cover: '/images/kitchen-1.jpg',
    items: [
      img('kitchen-1.jpg', 'Fitted kitchen with stone-look cabinets and white worktop'),
      img('kitchen-6.jpg', 'Gloss red kitchen with tall storage and shelving'),
      img('kitchen-2.jpg', 'Dark kitchen units with wall cabinets being fitted'),
      img('kitchen-3.jpg', 'Stone-look kitchen seen from the lounge'),
      img('kitchen-4.jpg', 'White kitchen with black handles and granite-look tops'),
      img('kitchen-5.jpg', 'Charcoal and white kitchen with washing machine space'),
    ],
  },
  {
    slug: 'cupboards',
    title: 'Cupboards',
    blurb: 'Built-in wardrobes and cupboards made to fit your space.',
    cover: '/videos/cupboard-1.jpg',
    items: [],
    videos: [
      { src: '/videos/cupboard-1.mp4', poster: '/videos/cupboard-1.jpg', title: 'Cupboard build 1' },
      { src: '/videos/cupboard-2.mp4', poster: '/videos/cupboard-2.jpg', title: 'Cupboard build 2' },
    ],
  },
  {
    slug: 'offices',
    title: 'Office Renovations',
    blurb: 'Partition walls, ceilings and fit-outs for working spaces.',
    cover: '/images/office-3.jpg',
    beforeAfter: {
      before: '/images/office-1.jpg',
      after: '/images/office-2.jpg',
      labels: ['Steel framing', 'Boarded walls'],
      caption: 'Drag the slider: steel studs go up, then the boards and doorway go on.',
    },
    items: [
      img('office-1.jpg', 'Steel stud framing for new office partition'),
      img('office-2.jpg', 'Plasterboard partition walls with doorway'),
      img('office-3.jpg', 'Finished open-plan office with new ceiling'),
      img('office-4.jpg', 'Office partition with door and viewing window'),
    ],
  },
]
