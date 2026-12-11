import bottleDash from '../assets/items/bottle-dash.jpg'
import bottle from '../assets/items/bottle.jpg'
import calculator from '../assets/items/calculator.jpg'
import earbudsDash from '../assets/items/earbuds-dash.jpg'
import earbuds from '../assets/items/earbuds.jpg'
import studentId from '../assets/items/studentid.jpg'

export const HERO_CATEGORIES = [
  { value: 'all', label: 'All Categories' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'id-cards', label: 'ID & Cards' },
  { value: 'keys', label: 'Keys & FOBs' },
  { value: 'bags', label: 'Bags & Pouches' },
  { value: 'wallets', label: 'Wallets' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'accessories', label: 'Accessories' },
]

export const CATEGORY_CHIPS = [
  { id: 'all', label: 'All' },
  { id: 'electronics', label: '🎧 Electronics' },
  { id: 'id-cards', label: '🪪 ID & Cards' },
  { id: 'keys', label: '🔑 Keys' },
  { id: 'bags', label: '🎒 Bags' },
  { id: 'wallets', label: '👛 Wallets' },
  { id: 'clothing', label: '🧥 Clothing' },
  { id: 'accessories', label: '🕶️ Accessories' },
]

export const LOCATION_CHIPS = [
  { id: 'all', label: 'Everywhere' },
  { id: 'Main Library', label: 'Main Library' },
  { id: 'Cafeteria', label: 'Cafeteria' },
  { id: 'Block A', label: 'HIMS BLOCK' },
  { id: 'Computer Lab', label: 'Computer Lab' },
  { id: 'Sports Ground', label: 'Sports Ground' },
]

export const REPORT_CATEGORIES = [
  'Electronics',
  'ID & Cards',
  'Bags & Packs',
  'Books & Notes',
  'Clothing',
  'Keys',
  'Wallets',
  'Accessories',
  'Other',
]

export const REPORT_CATEGORY_LABELS = {
  Electronics: '🎧 Electronics & Gadgets',
  'ID & Cards': '🪪 Student ID & Cards',
  'Bags & Packs': '🎒 Bags & Backpacks',
  'Books & Notes': '📚 Books, Notebooks & Pens',
  Clothing: '🧥 Jackets & Apparel',
  Keys: '🔑 Keychains & Keys',
  Wallets: '👛 Wallets & Purses',
  Accessories: '👓 Glasses, Rings, Watches',
  Other: '📦 Other Campus Gear',
}

export const CAMPUS_SPOTS = [
  { label: 'Hit library', value: 'Library 2F Quiet Hall' },
  { label: 'harsha cafe', value: 'Student Union Food Court' },
  { label: '⚙️ Eng Block C', value: 'Engineering Block C Lab' },
  { label: '🏀 Campus Gym', value: 'Recreation Center Gym' },
]

export const ITEMS = [
  {
    id: 'earbuds',
    title: 'Black wireless earbuds',
    cardDescription: 'found at the 2nd floor at HIMS block main library HIMS block',
    description:
      'Discovered resting on desk 4B in the quiet reading floor. Matte black case with engraved letters. Handed over to security.',
    type: 'found',
    category: 'electronics',
    categoryLabel: 'Electronics',
    locationKey: 'Main Library',
    location: 'Main Library',
    detailLocation: 'Main Library 2nd Floor',
    time: '2h ago',
    detailTime: '2 hours ago',
    ref: 'LUM-2026-0142',
    image: earbuds,
    alt: 'A matte black wireless earbud case resting on a polished oak library desk with books softly blurred in warm golden ambient library light',
  },
  {
    id: 'bottle',
    title: 'Blue steel water bottle',
    cardDescription:
      '750ml thermal bottle with outdoor club sticker and small dent near bottom ridge.',
    description:
      'Left behind near the south beverage station. 750ml stainless steel hydro flask with outdoor summit sticker.',
    type: 'lost',
    category: 'accessories',
    categoryLabel: 'Accessories',
    locationKey: 'Cafeteria',
    location: 'Cafeteria',
    detailLocation: 'Cafeteria Terrace',
    time: 'Yesterday',
    detailTime: 'Yesterday, 1:30 PM',
    ref: 'LUM-2026-0139',
    image: bottle,
    alt: 'A navy blue stainless steel insulated water flask with campus club stickers sitting on a cafeteria tabletop',
  },
  {
    id: 'studentid',
    title: 'Student ID card (Eng Dept)',
    claimTitle: 'Student ID Card',
    cardDescription:
      "Handed in to Security Desk 104. First name 'shetty', Faculty of computer science Engineering.",
    description:
      'Found dropped on walkway between Block A & Cafeteria. Handed in directly to Campus Dispatch 104.',
    type: 'found',
    category: 'id-cards',
    categoryLabel: 'ID & Cards',
    locationKey: 'Block A',
    location: 'Block A Hallway',
    detailLocation: 'Block A Entrance',
    time: 'Yesterday',
    detailTime: 'Yesterday, 4:00 PM',
    ref: 'LUM-2026-0138',
    image: studentId,
    alt: 'A campus student identification card enclosed in a translucent lanyard badge holder on a lecture hall desk',
  },
]

export const STUDENT_ITEMS = [
  {
    id: 'calc-claim',
    tab: 'claims',
    title: 'Casio Scientific Calculator fx-991EX',
    location: 'Main Library,',
    time: '2h ago',
    status: 'Under Review',
    statusClass: 'bg-primary-fixed text-on-primary-fixed-variant',
    ref: 'LUM-2026-0142',
    image: calculator,
    alt: 'A Casio scientific calculator sitting on a wooden library desk next to spiral notebooks',
    kind: 'claim',
  },
  {
    id: 'bottle-lost',
    tab: 'lost',
    title: 'Blue Steel Water Bottle (Hydro Flask)',
    location: 'Student Activity Center Bleachers',
    time: 'Yesterday',
    status: 'Submitted',
    statusClass: 'bg-secondary-fixed text-on-secondary-fixed',
    ref: 'LUM-2026-0098',
    image: bottleDash,
    alt: 'A stainless steel dark blue thermos water bottle with campus club stickers on an outdoor bench',
    kind: 'lost',
  },
  {
    id: 'earbuds-found',
    tab: 'found',
    title: 'Black Wireless Earbuds (Sony WF)',
    location: 'Dining Hall Table',
    time: '3d ago',
    status: 'Matched (2 Claims)',
    statusClass: 'bg-tertiary-container text-on-tertiary-container',
    ref: 'LUM-2026-0114',
    image: earbudsDash,
    alt: 'A matte black wireless earbuds charging case on a cafeteria table next to a notebook',
    kind: 'found',
  },
]

export const ADMIN_REPORTS = [
  {
    id: 'keys',
    title: 'Silver Keychain with Honda Fob',
    meta: 'Reported by Sarah Lee • Campus Quad Fountain',
    status: 'Open',
  },
  {
    id: 'jacket',
    title: 'North Face Puffer Jacket (Black, L)',
    meta: 'Reported by Gym Staff • Recreation Court 2',
    status: 'Matched',
  },
  {
    id: 'glasses',
    title: 'Prescription Glasses with Tortoise Frame',
    meta: 'Reported by Library Desk • Floor 2 Stacks',
    status: 'Open',
  },
]
