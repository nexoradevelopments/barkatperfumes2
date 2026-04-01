// @ts-nocheck

const gradients = {
  meAttar: ['from-amber-800 via-yellow-700 to-amber-600', 'from-yellow-800 via-amber-600 to-orange-700', 'from-orange-800 via-amber-700 to-yellow-600'],
  mePerfume: ['from-purple-900 via-amber-700 to-purple-800', 'from-indigo-900 via-purple-700 to-amber-600'],
  fwAttar: ['from-sky-700 via-teal-500 to-emerald-600', 'from-blue-700 via-cyan-500 to-teal-600'],
  fwPerfume: ['from-slate-800 via-blue-700 to-indigo-600', 'from-gray-800 via-slate-600 to-blue-700'],
  clone: ['from-rose-800 via-pink-600 to-fuchsia-700', 'from-fuchsia-800 via-rose-600 to-pink-700'],
  decant: ['from-teal-700 via-cyan-500 to-sky-600', 'from-emerald-700 via-teal-500 to-cyan-600'],
  bakhoor: ['from-stone-800 via-amber-900 to-stone-700', 'from-yellow-900 via-stone-700 to-amber-800'],
};

const getGradient = (category, index) => {
  const grads = gradients[category] || gradients.meAttar;
  return grads[index % grads.length];
};

export const middleEasternAttars = [
  { id: 'mea-1', name: 'Amber', category: 'Middle Eastern Attar', tag: 'Top Seller', description: 'Rich, warm amber attar with deep Oriental notes and lasting sillage', price: 499, gradient: getGradient('meAttar', 0), emoji: '🌙' },
  { id: 'mea-2', name: 'Rijali', category: 'Middle Eastern Attar', tag: 'Long Lasting', description: 'Bold masculine attar with woody undertones and spicy warmth', price: 599, gradient: getGradient('meAttar', 1), emoji: '👑' },
  { id: 'mea-3', name: 'Marj', category: 'Middle Eastern Attar', tag: 'Customer Favorite', description: 'Fresh green attar with a beautiful floral heart and clean finish', price: 449, gradient: getGradient('meAttar', 2), emoji: '🌿' },
  { id: 'mea-4', name: 'Woody Ajmal', category: 'Middle Eastern Attar', tag: 'Premium', description: 'Classic woody attar inspired by the finest Ajmal traditions', price: 549, gradient: getGradient('meAttar', 0), emoji: '🪵' },
  { id: 'mea-5', name: 'Majid Al Oud', category: 'Middle Eastern Attar', tag: 'Top Seller', description: 'Luxurious oud attar with smoky depth and royal character', price: 799, gradient: getGradient('meAttar', 1), emoji: '✨' },
  { id: 'mea-6', name: 'Barkat Oud', category: 'Middle Eastern Attar', tag: 'Premium', description: 'Our signature house oud blend — rich, complex, unforgettable', price: 699, gradient: getGradient('meAttar', 2), emoji: '🏆' },
  { id: 'mea-7', name: 'Ameer Al Oud', category: 'Middle Eastern Attar', tag: 'Long Lasting', description: 'Royal oud attar crafted for distinguished occasions and evenings', price: 899, gradient: getGradient('meAttar', 0), emoji: '👳' },
  { id: 'mea-8', name: 'Dehnal Oud', category: 'Middle Eastern Attar', tag: 'Premium', description: 'Pure Hindi oud distillation with intense woody richness', price: 999, gradient: getGradient('meAttar', 1), emoji: '💎' },
  { id: 'mea-9', name: 'Musk Al Tahara', category: 'Middle Eastern Attar', tag: 'Customer Favorite', description: 'Clean, soft white musk attar with elegant subtlety', price: 399, gradient: getGradient('meAttar', 2), emoji: '🤍' },
  { id: 'mea-10', name: 'Bin Shaikh', category: 'Middle Eastern Attar', tag: 'Top Seller', description: 'Noble attar blending rose and oud in perfect harmony', price: 649, gradient: getGradient('meAttar', 0), emoji: '🌹' },
  { id: 'mea-11', name: 'Kaaf', category: 'Middle Eastern Attar', tag: 'Long Lasting', description: 'Mysterious attar with rare ingredients and lasting trail', price: 749, gradient: getGradient('meAttar', 1), emoji: '🔮' },
  { id: 'mea-12', name: 'Royal Blue', category: 'Middle Eastern Attar', tag: 'Customer Favorite', description: 'Regal attar with sapphire-like freshness and royal depth', price: 549, gradient: getGradient('meAttar', 2), emoji: '💙' },
];

export const middleEasternPerfumes = [
  { id: 'mep-1', name: 'Sultan Al Oud EDP', category: 'Middle Eastern Perfume', tag: 'Premium', description: 'Majestic oud-based eau de parfum with commanding presence', price: 899, gradient: getGradient('mePerfume', 0), emoji: '👑' },
  { id: 'mep-2', name: 'Habibi Rose EDP', category: 'Middle Eastern Perfume', tag: 'Customer Favorite', description: 'Romantic Taif rose perfume with warm amber base notes', price: 799, gradient: getGradient('mePerfume', 1), emoji: '🌹' },
  { id: 'mep-3', name: 'Desert Nights EDP', category: 'Middle Eastern Perfume', tag: 'Long Lasting', description: 'Mysterious evening fragrance evoking Arabian desert nights', price: 849, gradient: getGradient('mePerfume', 0), emoji: '🌙' },
  { id: 'mep-4', name: 'Arabian Musk EDP', category: 'Middle Eastern Perfume', tag: 'Top Seller', description: 'Clean white musk perfume with warm amber base', price: 749, gradient: getGradient('mePerfume', 1), emoji: '✨' },
  { id: 'mep-5', name: 'Madinah Breeze EDP', category: 'Middle Eastern Perfume', tag: 'Customer Favorite', description: 'Light, spiritual fragrance inspired by holy lands', price: 699, gradient: getGradient('mePerfume', 0), emoji: '🕌' },
  { id: 'mep-6', name: 'Golden Sands EDP', category: 'Middle Eastern Perfume', tag: 'Premium', description: 'Warm, spicy oriental with golden amber and sandalwood', price: 799, gradient: getGradient('mePerfume', 1), emoji: '🏜️' },
];

export const frenchAttars = [
  { id: 'fwa-1', name: 'Imperial Valley', category: 'French & Western Attar', tag: 'Top Seller', description: 'Fresh valley-inspired attar with green and floral notes', price: 549, gradient: getGradient('fwAttar', 0), emoji: '🏔️' },
  { id: 'fwa-2', name: 'Aqua', category: 'French & Western Attar', tag: 'Customer Favorite', description: 'Crisp aquatic attar with clean citrus freshness', price: 449, gradient: getGradient('fwAttar', 1), emoji: '💧' },
  { id: 'fwa-3', name: 'Lavender Mist', category: 'French & Western Attar', tag: 'Premium', description: 'Calming French lavender attar with herbal elegance', price: 399, gradient: getGradient('fwAttar', 0), emoji: '💜' },
  { id: 'fwa-4', name: 'Citrus Bloom', category: 'French & Western Attar', tag: 'Customer Favorite', description: 'Bright citrus attar with bergamot and lemon zest', price: 349, gradient: getGradient('fwAttar', 1), emoji: '🍋' },
  { id: 'fwa-5', name: 'Velvet Rose', category: 'French & Western Attar', tag: 'Long Lasting', description: 'Soft French rose attar with velvety smooth finish', price: 499, gradient: getGradient('fwAttar', 0), emoji: '🌷' },
  { id: 'fwa-6', name: 'Ocean Drive', category: 'French & Western Attar', tag: 'Top Seller', description: 'Cool oceanic attar with sea breeze freshness', price: 449, gradient: getGradient('fwAttar', 1), emoji: '🌊' },
];

export const frenchPerfumes = [
  { id: 'fwp-1', name: 'CR7', category: 'French & Western Perfume', tag: 'Top Seller', description: 'Bold, sporty fragrance with citrus and woody notes', price: 599, gradient: getGradient('fwPerfume', 0), emoji: '⚽' },
  { id: 'fwp-2', name: 'Stronger With You', category: 'French & Western Perfume', tag: 'Long Lasting', description: 'Warm, sweet masculine scent with vanilla and cinnamon', price: 649, gradient: getGradient('fwPerfume', 1), emoji: '💪' },
  { id: 'fwp-3', name: 'D&G Light Blue', category: 'French & Western Perfume', tag: 'Customer Favorite', description: 'Fresh Mediterranean fragrance with citrus and cedar', price: 599, gradient: getGradient('fwPerfume', 0), emoji: '🌊' },
  { id: 'fwp-4', name: 'Club De Nuit', category: 'French & Western Perfume', tag: 'Top Seller', description: 'Intense, smoky fragrance with leather and spice', price: 699, gradient: getGradient('fwPerfume', 1), emoji: '🎭' },
  { id: 'fwp-5', name: '9PM', category: 'French & Western Perfume', tag: 'Long Lasting', description: 'Sweet, party-ready fragrance for unforgettable nights', price: 549, gradient: getGradient('fwPerfume', 0), emoji: '🌃' },
  { id: 'fwp-6', name: 'Rasasi Hawas', category: 'French & Western Perfume', tag: 'Customer Favorite', description: 'Fresh, sporty, aquatic scent with mass appeal', price: 599, gradient: getGradient('fwPerfume', 1), emoji: '🌿' },
];

export const cloneFragrances = [
  { id: 'cl-1', name: 'Stronger With You', subtitle: 'Inspired by Emporio Armani', category: 'Clone Fragrance', tag: 'Top Seller', description: 'Warm, sweet masculine clone with vanilla and cinnamon notes', price: 399, gradient: getGradient('clone', 0), emoji: '💪' },
  { id: 'cl-2', name: 'Rasasi Hawas', subtitle: 'Inspired by luxury designer', category: 'Clone Fragrance', tag: 'Customer Favorite', description: 'Fresh, sporty aquatic clone with incredible longevity', price: 399, gradient: getGradient('clone', 1), emoji: '🌊' },
  { id: 'cl-3', name: '9PM', subtitle: 'Inspired by Jean Paul Gaultier', category: 'Clone Fragrance', tag: 'Long Lasting', description: 'Sweet party fragrance clone — perfect for night outings', price: 349, gradient: getGradient('clone', 0), emoji: '🌙' },
  { id: 'cl-4', name: 'D&G Light Blue', subtitle: 'Inspired by Dolce & Gabbana', category: 'Clone Fragrance', tag: 'Customer Favorite', description: 'Fresh Mediterranean citrus clone with mass appeal', price: 349, gradient: getGradient('clone', 1), emoji: '💙' },
  { id: 'cl-5', name: 'Club De Nuit', subtitle: 'Inspired by Creed Aventus', category: 'Clone Fragrance', tag: 'Top Seller', description: 'Smoky, fruity clone of the king of fragrances', price: 449, gradient: getGradient('clone', 0), emoji: '🎭' },
];

export const decants = [
  { id: 'dc-1', name: 'Oud Collection Decant', category: 'Decant', tag: 'Premium', description: 'Sample the finest oud fragrances in convenient 5ml decant', price: 299, gradient: getGradient('decant', 0), emoji: '🧪' },
  { id: 'dc-2', name: 'Fresh Collection Decant', category: 'Decant', tag: 'Customer Favorite', description: 'Explore fresh and aquatic scents — perfect for beginners', price: 249, gradient: getGradient('decant', 1), emoji: '💧' },
  { id: 'dc-3', name: 'Rose Collection Decant', category: 'Decant', tag: 'Long Lasting', description: 'Discover romantic rose-based fragrances in mini sizes', price: 279, gradient: getGradient('decant', 0), emoji: '🌹' },
  { id: 'dc-4', name: 'Musk Collection Decant', category: 'Decant', tag: 'Top Seller', description: 'Clean musk variety pack for everyday wear', price: 249, gradient: getGradient('decant', 1), emoji: '🤍' },
  { id: 'dc-5', name: 'Woody Collection Decant', category: 'Decant', tag: 'Premium', description: 'Rich woody fragrances in convenient travel-size decants', price: 299, gradient: getGradient('decant', 0), emoji: '🌲' },
  { id: 'dc-6', name: 'Floral Collection Decant', category: 'Decant', tag: 'Customer Favorite', description: 'Beautiful floral fragrances in mini discovery set', price: 269, gradient: getGradient('decant', 1), emoji: '🌸' },
];

export const bakhoorProducts = [
  { id: 'bk-1', name: 'Oud Al Bakhoor', category: 'Bakhoor', tag: 'Premium', description: 'Premium oud chips that fill your space with royal aroma', price: 599, gradient: getGradient('bakhoor', 0), emoji: '🔥' },
  { id: 'bk-2', name: 'Rose Bakhoor', category: 'Bakhoor', tag: 'Customer Favorite', description: 'Rose-scented bakhoor incense for a romantic ambiance', price: 449, gradient: getGradient('bakhoor', 1), emoji: '🌹' },
  { id: 'bk-3', name: 'Amber Bakhoor', category: 'Bakhoor', tag: 'Top Seller', description: 'Rich amber bakhoor with warm, inviting smokiness', price: 499, gradient: getGradient('bakhoor', 0), emoji: '✨' },
  { id: 'bk-4', name: 'Musk Bakhoor', category: 'Bakhoor', tag: 'Long Lasting', description: 'White musk bakhoor for a clean, spiritual atmosphere', price: 399, gradient: getGradient('bakhoor', 1), emoji: '🤍' },
  { id: 'bk-5', name: 'Sandal Bakhoor', category: 'Bakhoor', tag: 'Premium', description: 'Pure sandalwood bakhoor for calming meditation', price: 449, gradient: getGradient('bakhoor', 0), emoji: '🪵' },
  { id: 'bk-6', name: 'Mixed Bakhoor Box', category: 'Bakhoor', tag: 'Customer Favorite', description: 'Assorted premium bakhoor collection in a gift box', price: 699, gradient: getGradient('bakhoor', 1), emoji: '🎁' },
];

export const bestsellers = [
  ...middleEasternAttars.filter(p => ['Amber', 'Rijali', 'Marj', 'Woody Ajmal', 'Majid Al Oud', 'Barkat Oud', 'Ameer Al Oud', 'Dehnal Oud', 'Musk Al Tahara', 'Bin Shaikh', 'Kaaf', 'Royal Blue'].includes(p.name)),
  ...frenchAttars.filter(p => ['Imperial Valley', 'Aqua'].includes(p.name)),
  ...frenchPerfumes.filter(p => ['CR7', 'Stronger With You', 'D&G Light Blue', 'Club De Nuit', '9PM', 'Rasasi Hawas'].includes(p.name)),
];

export const allProducts = [
  ...middleEasternAttars,
  ...middleEasternPerfumes,
  ...frenchAttars,
  ...frenchPerfumes,
  ...cloneFragrances,
  ...decants,
  ...bakhoorProducts,
];

export const categoryMap = {
  'middle-eastern-attars': { title: 'Middle Eastern Attars', subtitle: 'Authentic Arabian attars crafted from the finest natural ingredients', products: middleEasternAttars },
  'middle-eastern-perfumes': { title: 'Middle Eastern Perfumes', subtitle: 'Luxurious oriental eau de parfums with commanding presence', products: middleEasternPerfumes },
  'french-western-attars': { title: 'French & Western Attars', subtitle: 'Western-inspired attars blending European elegance with Eastern tradition', products: frenchAttars },
  'french-western-perfumes': { title: 'French & Western Perfumes', subtitle: 'Designer-quality fragrances inspired by the best of the West', products: frenchPerfumes },
  'clone-fragrances': { title: 'Clone Fragrances', subtitle: 'Inspired by luxury designer fragrances — premium quality at accessible prices', products: cloneFragrances },
  'decants': { title: 'Decants', subtitle: 'Try before you commit — premium fragrances in convenient sample sizes', products: decants },
  'bakhoor': { title: 'Bakhoor', subtitle: 'Traditional Arabian incense to elevate your space with heavenly aromas', products: bakhoorProducts },
};

export const testimonials = [
  { id: 1, name: 'Ahmed Khan', text: 'Amazing collection, top-notch quality! The attars last all day and the service is exceptional.', rating: 5 },
  { id: 2, name: 'Rahul S.', text: 'Best perfume shop in Aurangabad with long-lasting fragrances! Highly recommended for anyone who loves premium scents.', rating: 5 },
  { id: 3, name: 'Faraz Sheikh', text: 'Friendly service and premium fragrances! Barkat Oud is my all-time favorite attar.', rating: 5 },
  { id: 4, name: 'Irfan M.', text: 'The clone fragrances are incredible — you cannot tell the difference. Amazing value for money!', rating: 5 },
  { id: 5, name: 'Saeed A.', text: 'Been buying from Barkat Perfumes for 2 years now. The quality and consistency is unmatched in the city.', rating: 5 },
  { id: 6, name: 'Yusuf P.', text: 'The personalized fragrance service is outstanding. They helped me create my signature scent!', rating: 5 },
];
