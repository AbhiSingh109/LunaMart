// Fallback static product data (used when API is unavailable)
const products = [
  {
    id: 1, title: 'Lunar Glow Wireless Earbuds', category: 'Electronics',
    price: 89.99, originalPrice: 129.99, rating: 4.8, reviews: 2341,
    description: 'Experience sound from another dimension. Active noise cancelling, 30h battery life, and a crystal-clear transparent design that makes heads turn.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80',
    badge: 'Best Seller', stock: 48,
  },
  {
    id: 2, title: 'Obsidian Smart Watch', category: 'Electronics',
    price: 249.99, originalPrice: 349.99, rating: 4.7, reviews: 1892,
    description: 'Track your cosmos with AMOLED display, GPS, blood-oxygen monitoring, and a sleek obsidian finish.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    badge: 'Hot', stock: 22,
  },
  {
    id: 3, title: 'Void Mechanic Keyboard', category: 'Electronics',
    price: 159.99, originalPrice: 199.99, rating: 4.9, reviews: 876,
    description: '75% layout, hot-swappable switches, per-key RGB, and a satisfying tactile click.',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80',
    badge: 'New', stock: 15,
  },
  {
    id: 4, title: 'Nebula Gaming Mouse', category: 'Electronics',
    price: 69.99, originalPrice: 99.99, rating: 4.6, reviews: 3187,
    description: '25K DPI optical sensor, 11 programmable buttons, and an RGB underglow.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80',
    badge: null, stock: 67,
  },
  {
    id: 5, title: 'Eclipse Minimalist Backpack', category: 'Fashion',
    price: 119.99, originalPrice: 149.99, rating: 4.5, reviews: 1205,
    description: 'Water-resistant ripstop nylon, hidden RFID pockets, laptop sleeve.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    badge: 'Sale', stock: 33,
  },
  {
    id: 6, title: 'Aurora Running Shoes', category: 'Fashion',
    price: 139.99, originalPrice: 189.99, rating: 4.7, reviews: 2541,
    description: 'Carbon-fiber infused midsole, breathable mesh upper with aurora colorway.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    badge: 'Best Seller', stock: 41,
  },
  {
    id: 7, title: 'Cosmos Leather Watch', category: 'Fashion',
    price: 199.99, originalPrice: 279.99, rating: 4.8, reviews: 714,
    description: 'Sapphire crystal glass, genuine Italian leather strap.',
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80',
    badge: 'Premium', stock: 8,
  },
  {
    id: 8, title: 'Dark Matter Hoodie', category: 'Fashion',
    price: 89.99, originalPrice: 109.99, rating: 4.6, reviews: 4230,
    description: '400 GSM heavyweight French terry cotton. Garment-dyed in deep space black.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
    badge: null, stock: 92,
  },
  {
    id: 9, title: 'Starfield Scented Candle Set', category: 'Home',
    price: 44.99, originalPrice: 59.99, rating: 4.9, reviews: 987,
    description: 'Three celestially-inspired scents. 50hr burn time, hand-poured in obsidian vessels.',
    image: 'https://images.unsplash.com/photo-1602607070820-9e3aef1e7f8f?w=600&q=80',
    badge: 'Popular', stock: 56,
  },
  {
    id: 10, title: 'Orbit Desk Lamp', category: 'Home',
    price: 79.99, originalPrice: 109.99, rating: 4.5, reviews: 632,
    description: 'Adjustable colour temperature, wireless charging base, touch-sensitive dimmer.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
    badge: 'New', stock: 29,
  },
  {
    id: 11, title: 'Lunar Ceramic Mug Set', category: 'Home',
    price: 34.99, originalPrice: 44.99, rating: 4.7, reviews: 1843,
    description: 'Set of 4 hand-thrown ceramic mugs with a crackle glaze finish.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80',
    badge: null, stock: 74,
  },
  {
    id: 12, title: 'Pulsar Portable Speaker', category: 'Electronics',
    price: 129.99, originalPrice: 169.99, rating: 4.6, reviews: 2109,
    description: '360° immersive sound, IPX7 waterproof, 24h battery.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    badge: 'Hot', stock: 37,
  },
  {
    id: 13, title: 'Zenith Noise-Cancel Headphones', category: 'Electronics',
    price: 299.99, originalPrice: 399.99, rating: 4.9, reviews: 5612,
    description: '40mm planar-magnetic drivers, industry-leading ANC, 40h battery.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    badge: 'Best Seller', stock: 13,
  },
  {
    id: 14, title: 'Comet Yoga Mat', category: 'Sports',
    price: 69.99, originalPrice: 89.99, rating: 4.8, reviews: 1347,
    description: '6mm thick natural rubber with galaxy-print microfibre surface.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    badge: null, stock: 61,
  },
  {
    id: 15, title: 'Meteor Dumbbell Set', category: 'Sports',
    price: 189.99, originalPrice: 249.99, rating: 4.7, reviews: 823,
    description: 'Adjustable 5–52.5 lbs per dumbbell with a single click. Space-grade steel core.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    badge: 'Sale', stock: 19,
  },
  // Clothing
  { id:16, title:'Lunar Phase Silk Blouse', category:'Clothing', price:74.99, originalPrice:104.99, rating:4.6, reviews:892, description:'Floaty 100% mulberry silk blouse with a delicate moon-phase print. Relaxed fit, split hem, and an iridescent sheen.', image:'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&q=80', badge:'New', stock:34 },
  { id:17, title:'Constellation Oversized Hoodie', category:'Clothing', price:69.99, originalPrice:89.99, rating:4.8, reviews:2103, description:'400 GSM garment-dyed fleece hoodie with subtle constellation embroidery. Kangaroo pocket, dropped shoulders.', image:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80', badge:'Best Seller', stock:78 },
  { id:18, title:'Nebula Print Midi Dress', category:'Clothing', price:89.99, originalPrice:119.99, rating:4.7, reviews:1567, description:'Chiffon midi dress with an all-over nebula watercolour print. Smocked waist, adjustable straps, flowy skirt.', image:'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80', badge:'Hot', stock:21 },
  // Accessories
  { id:19, title:'Aurora Crystal Necklace', category:'Accessories', price:49.99, originalPrice:69.99, rating:4.8, reviews:1234, description:'18k gold-plated chain with a hand-faceted aurora-effect Swarovski crystal pendant. Tarnish-resistant, hypoallergenic.', image:'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80', badge:'Popular', stock:45 },
  { id:20, title:'Moonstone Stacking Ring Set', category:'Accessories', price:39.99, originalPrice:54.99, rating:4.7, reviews:876, description:'Set of 5 delicate stacking rings in sterling silver with genuine moonstone and opal-effect designs.', image:'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80', badge:'New', stock:60 },
  { id:21, title:'Cosmic Shield Sunglasses', category:'Accessories', price:59.99, originalPrice:84.99, rating:4.6, reviews:703, description:'Oversized shield frame with UV400-polarised gradient lenses. Lightweight TR90 frame, purple-to-smoke ombré tint.', image:'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80', badge:null, stock:38 },
  // Key Chains
  { id:22, title:'Crescent Moon Enamel Keychain', category:'Key Chains', price:12.99, originalPrice:17.99, rating:4.9, reviews:3421, description:'Hard enamel crescent moon charm on a solid brass key ring. Matte purple fill with gold plating. 4.5 cm wide.', image:'https://images.unsplash.com/photo-1618160702438-9b02c6f95b5f?w=600&q=80', badge:'Best Seller', stock:200 },
  { id:23, title:'Astronaut Acrylic Keychain', category:'Key Chains', price:9.99, originalPrice:14.99, rating:4.8, reviews:2109, description:'Double-sided holographic acrylic charm featuring a floating astronaut. Stainless-steel key ring with lobster clasp.', image:'https://images.unsplash.com/photo-1614595787078-df3592a5c200?w=600&q=80', badge:'Hot', stock:150 },
  { id:24, title:'Galaxy Globe Keychain', category:'Key Chains', price:14.99, originalPrice:19.99, rating:4.7, reviews:987, description:'Miniature resin globe with glitter galaxies. Each piece is hand-poured and unique. Comes in a velvet gift pouch.', image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', badge:null, stock:85 },
  // Make Up
  { id:25, title:'Stellar Glow Illuminating Highlighter', category:'Make Up', price:28.99, originalPrice:39.99, rating:4.9, reviews:4512, description:'Multi-dimensional highlighter with pearl and violet micro-shimmer pigments. Vegan, cruelty-free, 12hr wear.', image:'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80', badge:'Best Seller', stock:93 },
  { id:26, title:'Nebula 18-Pan Eyeshadow Palette', category:'Make Up', price:44.99, originalPrice:64.99, rating:4.8, reviews:6731, description:'18 blendable shades spanning mattes, satins, and foiled glitters inspired by deep-space nebulae.', image:'https://images.unsplash.com/photo-1583241800698-e8ab01830a63?w=600&q=80', badge:'Hot', stock:47 },
  { id:27, title:'Cosmic Velvet Lip Kit', category:'Make Up', price:22.99, originalPrice:29.99, rating:4.7, reviews:2884, description:'Liquid lipstick + matching liner. Matte velvet finish, 6 cosmic shades from Berry Nebula to Stardust Nude.', image:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80', badge:'Sale', stock:112 },
  // Books
  { id:28, title:'A Short History of Nearly Everything', category:'Books', price:16.99, originalPrice:22.99, rating:4.9, reviews:18432, description:'Bill Bryson takes you on an awe-inspiring journey through science — from the Big Bang to the rise of civilisation.', image:'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80', badge:'Best Seller', stock:200 },
  { id:29, title:'Cosmos by Carl Sagan', category:'Books', price:14.99, originalPrice:19.99, rating:5.0, reviews:32100, description:"Carl Sagan's landmark work on the universe and humanity's place in the cosmos. Beautifully written, endlessly inspiring.", image:'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80', badge:'Classic', stock:200 },
  { id:30, title:'Dark Matter — Blake Crouch', category:'Books', price:13.99, originalPrice:17.99, rating:4.8, reviews:21045, description:'A mind-bending sci-fi thriller about parallel universes and the choices that define us. Impossible to put down.', image:'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&q=80', badge:'Popular', stock:200 },
  // Dog Foods
  { id:31, title:'Stellar Paws Premium Adult Kibble', category:'Dog Foods', price:42.99, originalPrice:54.99, rating:4.8, reviews:5123, description:'Grain-free dry dog food with real salmon. Omega-3 rich, no artificial preservatives, supports coat and joint health.', image:'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=600&q=80', badge:'Best Seller', stock:67 },
  { id:32, title:'Cosmic Crunch Dental Dog Treats', category:'Dog Foods', price:18.99, originalPrice:24.99, rating:4.7, reviews:3872, description:'Triple-layer dental sticks with activated charcoal, mint and parsley. Reduces tartar by 70%, freshens breath.', image:'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80', badge:'Sale', stock:120 },
  { id:33, title:'Galaxy Grain-Free Wet Dog Food', category:'Dog Foods', price:32.99, originalPrice:44.99, rating:4.6, reviews:2341, description:'12 x 400g trays. Tender chicken and sweet potato in rich broth. Complete nutrition, no soy, corn or wheat.', image:'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=600&q=80', badge:'New', stock:55 },
];

export default products;
