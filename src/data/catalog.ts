export type PageRoute = 'home' | 'products' | 'about' | 'contact';

export type CollectionId = 'sportswear' | 'gymwear' | 'casual';

export type CategoryId =
  | 'football'
  | 'gloves'
  | 'jerseys'
  | 'gym-equipment'
  | 'sports-bags'
  | 'shirts'
  | 'hoodies'
  | 'shorts'
  | 'trousers';

export interface BrandConfig {
  name: string;
  owner: string;
  developer: string;
  developerPhone: string;
  developerWhatsappUrl: string;
  copyright: string;
  whatsappNumber: string;
  whatsappUrl: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  heroImage: string;
  stadiumThemeBg: string;
}

export interface ProductItem {
  id: string;
  name: string;
  collection: CollectionId;
  collectionLabel: string;
  category: CategoryId;
  categoryLabel: string;
  subtitle: string;
  image: string;
  featuredOnHome?: boolean;
  isNew?: boolean;
  isCustom?: boolean;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  collection: CollectionId;
  description: string;
  image: string;
}

export interface CollectionMeta {
  id: CollectionId;
  title: string;
  eyebrow: string;
  description: string;
}

export const CUSTOM_PRODUCTS_STORAGE_KEY = 'first_a_sports_custom_products_v1';

export const BRAND: BrandConfig = {
  name: 'First A Sports',
  owner: 'Abubaker Khalid',
  developer: 'Huzaifa Chand',
  developerPhone: '+923460414535',
  developerWhatsappUrl: 'https://wa.me/923460414535',
  copyright: '© 2026 First A Sports. All Rights Reserved.',
  whatsappNumber: '+923187230218',
  whatsappUrl: 'https://wa.me/923187230218',
  email: 'firstasports@gmail.com',
  instagramHandle: '@first_a_sports_mg',
  instagramUrl:
    'https://www.instagram.com/first_a_sports_mg?cnvx=YjFpMzZoa2dmMDh3',
  mapsUrl: 'https://maps.app.goo.gl/bJMMKfWv4qWBKJKc7?g_st=aw',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s11471094509592084000',
  heroImage: '/src/assets/images/hero_first_a_sports_1798314922615.jpg',
  stadiumThemeBg:
    '/assets/aistudio/JERSEY___Premium_Football_Jersey_Shop_Landing_Page__1__bf559c07.jpg',
};

export function getWhatsAppOrderUrl(productName: string, categoryLabel: string): string {
  const message = `Assalam-o-Alaikum First A Sports, I would like to order "${productName}" (${categoryLabel}). Please share availability, sizes, and delivery details.`;
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: 'sportswear',
    title: 'Sportswear',
    eyebrow: 'Match & Pitch',
    description:
      'Match-grade footballs, breathable team kits, jerseys, and athletic match shorts built for serious play.',
  },
  {
    id: 'gymwear',
    title: 'Gymwear',
    eyebrow: 'Training & Gear',
    description:
      'Tapered training trousers, flexible workout shorts, padded lifting gloves, gym equipment, and carry bags.',
  },
  {
    id: 'casual',
    title: 'Casual Garments',
    eyebrow: 'Fashion Wear',
    description:
      'Everyday heavyweight hoodies, crisp shirts, clean crewneck tees, and relaxed fleece shorts.',
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'football',
    label: 'Football',
    collection: 'sportswear',
    description: 'Hand-stitched match balls and complete pitch kits.',
    image: '/src/assets/images/products/football.jpg',
  },
  {
    id: 'jerseys',
    label: 'Jerseys',
    collection: 'sportswear',
    description: 'Breathable athletic shirts and team football kits.',
    image: '/src/assets/images/products/jersey.jpg',
  },
  {
    id: 'gloves',
    label: 'Gloves',
    collection: 'gymwear',
    description: 'Padded gym lifting and wrist-support gloves.',
    image: '/src/assets/images/products/gym_gloves.jpg',
  },
  {
    id: 'gym-equipment',
    label: 'Gym Equipment',
    collection: 'gymwear',
    description: 'Compact hex dumbbells, jump ropes, and home gear.',
    image: '/src/assets/images/products/gym_equipment.jpg',
  },
  {
    id: 'sports-bags',
    label: 'Sports Bags',
    collection: 'gymwear',
    description: 'Structured duffel bags for gym sessions and travel.',
    image: '/src/assets/images/products/sports_bag.jpg',
  },
  {
    id: 'hoodies',
    label: 'Hoodies',
    collection: 'casual',
    description: 'Heavyweight cotton fleece and technical zip hoodies.',
    image: '/src/assets/images/products/hoodie_grey.jpg',
  },
  {
    id: 'shirts',
    label: 'Shirts',
    collection: 'casual',
    description: 'Tailored casual button shirts and solid crewneck tees.',
    image: '/src/assets/images/products/shirt_stone.jpg',
  },
  {
    id: 'shorts',
    label: 'Shorts',
    collection: 'casual',
    description: 'Training, match, and relaxed everyday fleece shorts.',
    image: '/src/assets/images/products/shorts_slate.jpg',
  },
  {
    id: 'trousers',
    label: 'Trousers',
    collection: 'gymwear',
    description: 'Tapered athletic joggers and stretch training trousers.',
    image: '/src/assets/images/products/gym_trousers.jpg',
  },
];

export const SHOWCASE_PANELS: {
  id: string;
  label: string;
  image: string;
  tone: 'navy' | 'royal';
  collection?: CollectionId;
  category?: CategoryId;
}[] = [
  {
    id: 'panel-sportswear',
    label: 'SPORTSWEAR',
    image: '/src/assets/images/products/football_kit.jpg',
    tone: 'navy',
    collection: 'sportswear',
  },
  {
    id: 'panel-gymwear',
    label: 'GYMWEAR',
    image: '/src/assets/images/products/gym_gloves.jpg',
    tone: 'royal',
    collection: 'gymwear',
  },
  {
    id: 'panel-fashion',
    label: 'FASHION WEAR',
    image: '/src/assets/images/products/hoodie_grey.jpg',
    tone: 'navy',
    collection: 'casual',
  },
];

export const DEFAULT_PRODUCTS: ProductItem[] = [
  // Sportswear
  {
    id: 'match-football-classic',
    name: 'Classic Match Football',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'football',
    categoryLabel: 'Football',
    subtitle: 'Traditional panel construction for true flight and grip.',
    image: '/src/assets/images/products/football.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'pro-football-kit',
    name: 'Complete Football Kit',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Matched black and crimson breathable jersey with team shorts.',
    image: '/src/assets/images/products/football_kit.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'team-match-jersey',
    name: 'Match Performance Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Lightweight moisture-wicking cut for clubs and training.',
    image: '/src/assets/images/products/jersey.jpg',
    featuredOnHome: true,
  },
  {
    id: 'match-football-shorts',
    name: 'Match Football Shorts',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Quick-dry athletic fabric with contrast side stripe detailing.',
    image: '/src/assets/images/products/football_shorts.jpg',
    featuredOnHome: true,
  },
  {
    id: 'teal-performance-longsleeve',
    name: 'Teal Sports Performance Shirt',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Black and teal gradient long-sleeve performance top for training and matches.',
    image: '/assets/aistudio/sports_t-shirt_design_6de30a07.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'ombre-training-longsleeve',
    name: 'Ombre Long-Sleeve Sports Shirt',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Fade-dyed black to white athletic shirt with reflective shoulder accents.',
    image: '/assets/aistudio/Stay_comfortable_and_confident_during_every__83308e07.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'bayern-white-collared-jersey',
    name: 'FC Bayern White Collared Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Classic white collared football shirt finished with navy and red sleeve trim.',
    image: '/assets/aistudio/adidas_Unisex_Kids_Germany_26_Home_Replica_Jersey__6fda0525.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'royal-blue-pro-soccer-jersey',
    name: 'Royal Blue Pro Soccer Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Breathable geometric-mesh royal and aqua football shirt with lime seam piping.',
    image: '/assets/aistudio/Amazon_com__Arcarius_Men_s_Pro_Soccer_Jersey____13440e3b.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'fcb-cream-navy-retro-jersey',
    name: 'F.C.B. Cream & Navy Retro Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Ivory V-neck football jersey with navy side panels and subtle tonal crest print.',
    image: '/assets/aistudio/Barca_____8e1d421f.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'bournemouth-red-black-jersey',
    name: 'AFC Bournemouth Red & Black Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Red and black vertical striped football jersey with gold collar and cuff trim.',
    image: '/assets/aistudio/Umbro_Bournemouth_Home_Shirt_25_26_Juniors_-_JL___Red_Caviar_ab4cbcee.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'hibernian-teal-black-shirt',
    name: 'Hibernian Teal & Black Training Shirt',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Turquoise and black textured-shoulder football training top.',
    image: '/assets/aistudio/Hibernian_Training_Shirt__l__e8acfcda.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'awaydays-collared-jersey',
    name: 'AWAYDAYS Collared Football Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Navy, crimson, and white collared retro soccer shirt with crest detailing.',
    image: '/assets/aistudio/968977676123427724_56370b43.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'sky-blue-white-away-jersey',
    name: 'Sky Blue & White Away Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Light blue football shirt with navy chevron and patterned white sleeves.',
    image: '/assets/aistudio/2025_2026_Away_49941867.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'bayer-leverkusen-black-red-jersey',
    name: 'Bayer Leverkusen Black & Red Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Black football jersey accented with a bold red vertical center stripe.',
    image: '/assets/aistudio/Camisetas__equipaciones_del_Bayer_Leverkusen_-_F_tbol_alem_n_en_Subside_Sports_42cd9be4.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'aston-villa-claret-blue-jersey',
    name: 'Aston Villa Claret & Blue Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Deep claret striped home shirt paired with sky blue raglan sleeves.',
    image: '/assets/aistudio/Aston_Villa_21-22_Women_s_Signed_Home_Shirt__l__7e542eb1.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-15-basketball-kit',
    name: 'Black #15 Basketball Uniform Kit',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Matched black sleeveless #15 jersey and shorts trimmed in white.',
    image: '/assets/aistudio/Basketball_uniform_a022d721.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-red-00-basketball-tank',
    name: 'Black & Red #00 Basketball Tank',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Sleeveless black basketball jersey with red-and-white ribbed trim and #00 print.',
    image: '/assets/aistudio/Basketball_Tank_Black_00_Print_-_Size_L_30e32085.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-grey-10-football-kit',
    name: 'Black & Grey #10 Football Kit',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Hex-patterned black, charcoal, white, and red jersey with matching #10 shorts.',
    image: '/assets/aistudio/423408802488640490_eb25f9e5.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'pink-gold-00-basketball-jersey',
    name: 'Pink & Gold #00 Basketball Jersey',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Mesh throwback basketball tank in pink finished with white and gold trim.',
    image: '/assets/aistudio/Custom_Pink_White-Gold_Authentic_Throwback_Basketball_Jersey_c6440ff5.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'brooklyn-26-black-basketball-tank',
    name: 'Brooklyn #26 Black Basketball Tank',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Sleeveless black mesh jersey with crisp white #26 print and striped collar.',
    image: '/assets/aistudio/Camiseta_de_Basquete_Masculina_Brooklyn_Gr_fica_N_mero_26__Decote_Redondo_Sem_Mangas__Estilo_Minimalista__Adequado_para_Primavera_e_Ver_o_fd2ed3c3.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'seahawks-28-neon-football-kit',
    name: 'Seahawks #28 Neon Lime Football Kit',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Custom neon green and royal blue #28 American football jersey with matching padded pants.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_4.13.35_PM_c9ba3bf5.jpeg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'east-howard-jaguars-football-kit',
    name: 'East Howard Jaguars Football Kit',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Sky blue mesh team jersey featuring Jaguars crest paired with black padded pants.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_4.13.34_PM_3f13b38a.jpeg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'teal-universoul-1989-tracksuit-set',
    name: 'Teal Universoul 1989 Tracksuit Set',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'trousers',
    categoryLabel: 'Trousers',
    subtitle: 'Matching teal fleece graphic hoodie and joggers set with bold white 1989 flame prints.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_4.13.33_PM_ae72b262.jpeg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'spartans-25-blue-football-kit',
    name: 'Spartans #25 Blue & Black Football Kit',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'jerseys',
    categoryLabel: 'Jerseys',
    subtitle: 'Electric blue and black #25 American football jersey paired with striped padded pants.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_4.13.31_PM_3830ecb0.jpeg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'cream-only-artists-graphic-tee',
    name: 'Cream Only Artists Graphic Tee',
    collection: 'sportswear',
    collectionLabel: 'Sportswear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Off-white athletic-cut crewneck T-shirt with blue paint-splatter statue graphic print.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_4.13.32_PM_1aa7bc30.jpeg',
    featuredOnHome: true,
    isNew: true,
  },

  // Gymwear
  {
    id: 'gym-lifting-gloves',
    name: 'Padded Gym Gloves',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'gloves',
    categoryLabel: 'Gloves',
    subtitle: 'Wrist-wrap support with anti-slip palm padding for heavy sets.',
    image: '/src/assets/images/products/gym_gloves.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'tapered-gym-trousers',
    name: 'Tapered Training Trousers',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'trousers',
    categoryLabel: 'Trousers',
    subtitle: 'Flexible athletic fit with drawstring waist and cuffed ankles.',
    image: '/src/assets/images/products/gym_trousers.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'performance-gym-shorts',
    name: 'Performance Workout Shorts',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Breathable black training shorts with practical side pockets.',
    image: '/src/assets/images/products/gym_shorts.jpg',
    featuredOnHome: true,
  },
  {
    id: 'breathable-gym-shirt',
    name: 'Athletic Training Shirt',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Structured mesh weave built to stay cool under intensity.',
    image: '/src/assets/images/products/gym_shirt.jpg',
  },
  {
    id: 'hex-dumbbell-rope-set',
    name: 'Dumbbells & Jump Rope Set',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'gym-equipment',
    categoryLabel: 'Gym Equipment',
    subtitle: 'Matte hex dumbbells paired with tangle-free speed rope.',
    image: '/src/assets/images/products/gym_equipment.jpg',
  },
  {
    id: 'black-sports-duffel',
    name: 'Canvas Sports Duffel Bag',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'sports-bags',
    categoryLabel: 'Sports Bags',
    subtitle: 'Spacious matte-black carryall built for gym sessions and travel.',
    image: '/src/assets/images/products/sports_bag.jpg',
  },
  {
    id: 'crimson-trim-duffel',
    name: 'Team Holdall Sports Bag',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'sports-bags',
    categoryLabel: 'Sports Bags',
    subtitle: 'Reinforced strap duffel with quick-access front pocket.',
    image: '/src/assets/images/products/sports_bag_crimson.jpg',
  },
  {
    id: 'sleeveless-training-tank-pack',
    name: 'Sleeveless Training Tank Pack',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Breathable athletic muscle tanks in sand, grey, maroon, and black.',
    image: '/assets/aistudio/ASRV___Training_Apparel__Activewear___Gym_Clothes_e1886018.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'quick-dry-compression-short',
    name: 'Quick-Dry Compression Base Layer',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Short-sleeve matte black compression top for gym and outdoor sessions.',
    image: '/assets/aistudio/Quick_drying_Men_s_Base_Layer_Top_Outdoor_Training__67f8f0f6.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'asrv-2in1-gym-shorts-pack',
    name: 'ASRV 2-in-1 Gym Shorts Pack',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Layered training shorts with liner in olive, black, grey, taupe, and sand.',
    image: '/assets/aistudio/ASRV___Training_Apparel__Activewear___Gym_Clothes__1__6d9384eb.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'navy-grey-sleeveless-tank-duo',
    name: 'Navy & Grey Sleeveless Tank Duo',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Breathable athletic muscle tanks accented with lime collar stitching.',
    image: '/assets/aistudio/737534876463715549_50c68ff9.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'grey-2in1-running-shorts',
    name: 'Grey 2-in-1 Running Shorts',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Slate grey outer shell paired with black inner compression liner.',
    image: '/assets/aistudio/1116611302515471935_db97e23f.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'ua-mesh-chevron-gym-singlet',
    name: 'UA Mesh Chevron Gym Singlet',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Black and charcoal dotted chevron sleeveless top with mesh side panels.',
    image: '/assets/aistudio/1142999580402809410_f3ea2cfc.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'olive-textured-muscle-tank',
    name: 'Olive Textured Muscle Tank',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Breathable waffle-knit sage olive gym tank with curved drop hem.',
    image: '/assets/aistudio/Regata_Sem_Mangas_M_sculo_Homem_Academia_Fitness__Camisa_de_Treino_Adequada_para_Levantamento_de_Peso__Lazer_ao_Ar_Livre__Caminhada__Basquete__Futebol__Esportes_de_Ver_o_f4c6690f.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'silver-bcore-training-tee',
    name: 'Silver B-Core Training T-Shirt',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Moisture-wicking heather silver short-sleeve workout tee with raglan sleeves.',
    image: '/assets/aistudio/Badger_4120_B-Core_Sport_Shoulders_T-Shirt_-_Silver___4XL_c32cec61.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'essential-gym-tee-3pack',
    name: 'Essential Gym T-Shirt 3-Pack',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Clean crewneck athletic tees in solid black, crisp white, and deep navy.',
    image: '/assets/aistudio/Kit_3_Camisetas_Masculinas_Polo_Wear_0b521081.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'essential-cotton-singlet-4pack',
    name: 'Essential Cotton Singlet 4-Pack',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Classic everyday gym vests in black, charcoal, heather grey, and white.',
    image: '/assets/aistudio/Singlet_7924a574.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'gym-time-white-graphic-tee',
    name: 'GYM TIME White Graphic Tee',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Crisp white crewneck workout T-shirt with bold black brush lettering.',
    image: '/assets/aistudio/GYM_TIME_Products_a97772f6.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'white-mesh-script-tank',
    name: 'White Mesh Script Tank Top',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Breathable perforated white mesh vest accented with double-striped trim.',
    image: '/assets/aistudio/1066156911761733755_cefdde8e.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'white-blue-panel-fitness-tee',
    name: 'White & Blue Side-Panel Tee',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Lightweight white gym T-shirt with ventilated sky blue side panels.',
    image: '/assets/aistudio/Simple_White_Fitness_T_Shirt_for_Gym_382c031e.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'vital-white-seamless-gym-tee',
    name: 'Vital White Seamless Gym Tee',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Fitted crisp white performance tee with subtle micro-mesh chest ventilation.',
    image: '/assets/aistudio/Vital___SS_T-Shirt_d1766266.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'grey-varsity-gym-tank',
    name: 'Grey Varsity GYM Tank Top',
    collection: 'gymwear',
    collectionLabel: 'Gymwear',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Soft heather grey cotton sleeveless gym vest with white varsity print.',
    image: '/assets/aistudio/Amazon_com__Gym_Shirt_Sporty_White_Print_Tank_Top__c3eac9e8.jpg',
    featuredOnHome: true,
    isNew: true,
  },

  // Casual Garments / Fashion Wear
  {
    id: 'heather-grey-hoodie',
    name: 'Heavyweight Fleece Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Relaxed drop-shoulder silhouette in soft brushed cotton.',
    image: '/src/assets/images/products/hoodie_grey.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-tech-zip-hoodie',
    name: 'Technical Zip Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Structured jet-black zip layer built for everyday street style.',
    image: '/src/assets/images/products/hoodie_black.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'stone-casual-shirt',
    name: 'Classic Casual Button Shirt',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Crisp everyday cotton shirt in versatile warm stone.',
    image: '/src/assets/images/products/shirt_stone.jpg',
    featuredOnHome: true,
  },
  {
    id: 'essential-black-tshirt',
    name: 'Essential Crewneck T-Shirt',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Clean heavyweight jersey tee tailored for daily wear.',
    image: '/src/assets/images/products/tshirt_black.jpg',
    featuredOnHome: true,
  },
  {
    id: 'slate-fleece-shorts',
    name: 'Relaxed Fleece Shorts',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Soft everyday shorts with adjustable drawcord waistband.',
    image: '/src/assets/images/products/shorts_slate.jpg',
  },
  {
    id: 'casual-sleeveless-tank-pack',
    name: 'Sleeveless Layering Tank Pack',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Relaxed sleeveless everyday tanks in sand, grey, maroon, and black.',
    image: '/assets/aistudio/ASRV___Training_Apparel__Activewear___Gym_Clothes_e1886018.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'cotton-crewneck-tee-pack',
    name: 'Essential Cotton T-Shirt Pack',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Short-sleeve cotton tees in olive, grey, white, charcoal, and black.',
    image: '/assets/aistudio/JACK___JONES_Mens_Noa_T-Shirt_Plus_Size_Short_Sleeve_Cotton_680d109a.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'parisian-navy-white-tracksuit',
    name: 'Parisian Navy & White Tracksuit',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'trousers',
    categoryLabel: 'Trousers',
    subtitle: 'Matched zip jacket and tapered pants in crisp white and deep navy.',
    image: '/assets/aistudio/The_All-Occasion_Parisian_Casual_Sportswear_Set_-_Casual_Sport_Jackets_And_Sport_Pants__With_Geometric_Pattern_Designs__For_Fitness_And_Running____SHEIN_a604bcd0.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-knit-polo-shorts-set',
    name: 'Black Knit Polo & Shorts Set',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Textured zip-collar black knit polo paired with matching relaxed shorts.',
    image: '/assets/aistudio/Men_s_Black_Knit_Co-Ord_Set___Premium_Summer_Polo___Shorts_Outfit_acf3420c.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'fleece-joggers-3-pack',
    name: 'Fleece Joggers 3-Color Pack',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'trousers',
    categoryLabel: 'Trousers',
    subtitle: 'Elastic-cuff cotton sweatpants in navy, light grey, and charcoal grey.',
    image: '/assets/aistudio/null_-_Trousers_-_CLOTHING_-_Man_869990a4.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'cream-piped-wide-trousers',
    name: 'Cream Piped Wide-Leg Pants',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'trousers',
    categoryLabel: 'Trousers',
    subtitle: 'Relaxed ivory wide-leg lounge pants detailed with black curved piping.',
    image: '/assets/aistudio/Follow___Comment__Link__To_Get_Link_____Old_money__c707c03b.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'charcoal-boxy-pullover-hoodie',
    name: 'Charcoal Boxy Pullover Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Heavyweight drop-shoulder pullover hoodie with kangaroo pocket and clean no-drawstring hood.',
    image: '/assets/aistudio/953496552355319717_0a9e0b60.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'washed-black-zip-up-hoodie',
    name: 'Washed Black Zip-Up Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Relaxed cropped full-zip fleece hoodie with faded charcoal finish and sleeve emblem.',
    image: '/assets/aistudio/ig_verdant_usa_453c46aa.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'jet-black-oversized-hoodie',
    name: 'Jet Black Oversized Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Clean jet-black heavy fleece pullover hoodie with structured double-layer hood and front pocket.',
    image: '/assets/aistudio/Jesus_cross_flower_oversized_hoodie_backprint_d28eb89f.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'classic-black-drawstring-hoodie',
    name: 'Classic Black Drawstring Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Warm heavyweight black fleece hoodie featuring metal-tipped drawstrings and kangaroo pocket.',
    image: '/assets/aistudio/CLASSIC_BLACK_WINTER_HOODIE___WARM_AND_HEAVY_FLEECE_UNISEX_FIT_6d1c1125.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'essential-black-zip-hoodie',
    name: 'Essential Black Zip Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Clean everyday black full-zip fleece hoodie with brushed interior and split front pockets.',
    image: '/assets/aistudio/446349013088858242_c1fa1e17.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'charcoal-grey-cross-zip-hoodie',
    name: 'Charcoal Grey Cross Zip Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Oversized washed grey two-way zip hoodie with embroidered black cross chest emblem.',
    image: '/assets/aistudio/Cross_Oversized_Fleece_Zip-up_Hoodie__Khaki__a0c9e70f.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'washed-navy-graphic-hoodie',
    name: 'Washed Navy Graphic Pullover Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Faded navy heavy cotton hoodie featuring minimal white chest print and relaxed boxy fit.',
    image: '/assets/aistudio/ZETA_DIVISION_MARCH_2025_ITEMS_837f3f04.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'cream-star-graphic-hoodie',
    name: 'Cream Star Graphic Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Soft off-white oversized pullover hoodie with airbrushed blue and pink star chest artwork.',
    image: '/assets/aistudio/Hoodie_Png_58061447.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'sand-beige-drawstring-hoodie',
    name: 'Sand Beige Drawstring Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Clean neutral sand fleece pullover hoodie with matching tipped drawstrings and kangaroo pocket.',
    image: '/assets/aistudio/Hoods_b217a77d.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'royal-blue-los-angeles-hoodie',
    name: 'Royal Blue Los Angeles Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Vintage-style royal blue fleece hoodie with distressed white Los Angeles collegiate print.',
    image: '/assets/aistudio/Los_Angeles_Hoodie___Vintage_LA_Sweatshirt___Retro_Unisex_Los_Angeles_Pullover___California_Gift_05ef4d5a.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'crisp-white-pullover-hoodie',
    name: 'Crisp White Pullover Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Minimalist pure white drop-shoulder fleece hoodie with clean no-drawstring neckline.',
    image: '/assets/aistudio/Classic_Hoodie_-_White_-_M_3ef0924c.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'ivory-drawstring-fleece-hoodie',
    name: 'Ivory Drawstring Fleece Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Relaxed-fit ivory cream cotton hoodie finished with metal-tipped drawstrings and front pocket.',
    image: '/assets/aistudio/Hoodies_for_Men___Drawstring_Hood__Kangaroo_Pocket__Ribbed_Hem___Relaxed_Fit_16397595.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-spova-graphic-hoodie',
    name: 'Black SPOVA Graphic Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Relaxed jet-black fleece pullover hoodie with tricolor chest wordmark and front pocket.',
    image: '/assets/aistudio/__Spova_x_Swank_Collab_Got_Me_Feeling_Some_Type__8e99964d.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-local-heroes-heart-hoodie',
    name: 'Black Local Heroes Heart Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Heavyweight black pullover hoodie featuring red heart Local Heroes graphic print.',
    image: '/assets/aistudio/BLUZA_I_HEART_LH_CZARNA_b371f92d.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'espresso-brown-boxy-hoodie',
    name: 'Espresso Brown Boxy Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Heavyweight vintage brown drop-shoulder pullover hoodie with structured hood and pocket.',
    image: '/assets/aistudio/Calabasas_Crop_Hoodie___Heavyweight_-_Standard___Small___Vintage_Brown_df15cb14.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'slate-grey-triple-star-hoodie',
    name: 'Slate Grey Triple-Star Hoodie',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'hoodies',
    categoryLabel: 'Hoodies',
    subtitle: 'Washed dark grey pullover hoodie detailed with tonal stitched three-star chest embroidery.',
    image: '/assets/aistudio/pinterest__sturzberg__________e69864aa.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'cream-textured-camp-collar-shirt',
    name: 'Cream Textured Camp-Collar Shirt',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Breathable off-white short-sleeve button shirt with relaxed open camp collar.',
    image: '/assets/aistudio/CAMISA_ESTRUCTURA_1201d9bb.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'classic-navy-cotton-polo-shirt',
    name: 'Classic Navy Cotton Polo Shirt',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Clean everyday navy blue short-sleeve polo shirt with structured collar and placket.',
    image: '/assets/aistudio/OLD_NAVY_e74d05f7.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'white-black-layered-long-sleeve-tee',
    name: 'White & Black Layered Long-Sleeve Tee',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Streetwear boxy white tee layered over contrast black cuffed long sleeves.',
    image: '/assets/aistudio/Double_edge_tee_just_drop____streetwearindia__a6db4d40.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'washed-slate-blue-crewneck-tee',
    name: 'Washed Slate Blue Crewneck Tee',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Soft garment-dyed slate blue heavyweight cotton tee with vintage faded seams.',
    image: '/assets/aistudio/1107604102133248112_75772a16.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'boxy-heavyweight-black-tshirt',
    name: 'Boxy Heavyweight Black T-Shirt',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Structured jet-black heavyweight cotton tee featuring thick ribbed crew neckline.',
    image: '/assets/aistudio/812688695294713097_1a8efc9a.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-white-striped-long-sleeve-tee',
    name: 'Black & White Striped Long-Sleeve Tee',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Relaxed long-sleeve cotton tee in classic monochrome horizontal stripes.',
    image: '/assets/aistudio/963840757723936082_8c560c9a.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-open-collar-knit-polo',
    name: 'Black Open-Collar Knit Polo',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Fine-knit matte black short-sleeve polo featuring clean buttonless open collar.',
    image: '/assets/aistudio/Black_Stendhal_Cashmere_Polo_Shirt___GABRIELA__e16da90a.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'relaxed-drop-shoulder-black-tee',
    name: 'Relaxed Drop-Shoulder Black Tee',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Everyday soft cotton black T-shirt tailored with a relaxed drop-shoulder drape.',
    image: '/assets/aistudio/1071997517946175265_eb5d1cf9.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'espresso-brown-camp-collar-shirt',
    name: 'Espresso Brown Camp-Collar Shirt',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Minimalist dark brown short-sleeve button shirt with relaxed collar and contrast buttons.',
    image: '/assets/aistudio/898679300660801551_7e814b26.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'grey-plaid-short-sleeve-polo-shirt',
    name: 'Grey Plaid Short-Sleeve Polo Shirt',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shirts',
    categoryLabel: 'Shirts',
    subtitle: 'Lightweight woven grey and cream check pullover shirt with half-button placket.',
    image: '/assets/aistudio/__d6fd3fc3.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'washed-black-corduroy-shorts',
    name: 'Washed Black Corduroy Shorts',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Soft pigment-washed charcoal corduroy shorts with elastic drawstring waist and side pockets.',
    image: '/assets/aistudio/Katin_Cord_Local_Short_-_Men_s_Black_Wash__S_5dfca275.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'espresso-brown-sweat-shorts',
    name: 'Espresso Brown Sweat Shorts',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Relaxed-fit dark brown fleece shorts finished with contrast cream drawstrings and pockets.',
    image: '/assets/aistudio/Slash_Sweat_Half_Shorts__Brown__6318288b.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-split-hem-sweat-shorts',
    name: 'Black Split-Hem Sweat Shorts',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Loose matte black cotton sweat shorts featuring white flat drawstrings and curved hem.',
    image: '/assets/aistudio/Men_s_Simple_Solid_Color_Casual_Sweat_Shorts__Loose_Sports_c7d228fa.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'khaki-stretch-chino-shorts',
    name: 'Khaki Stretch Chino Shorts',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Clean everyday sand-khaki tailored shorts with zip fly, belt loops, and stretch comfort.',
    image: '/assets/aistudio/O_Neill_Men_s_Jay_Stretch_18__Shorts_in_Khaki__Size_32__Elastane_24c27cc4.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'black-white-stripe-runner-shorts',
    name: 'Black White-Stripe Runner Shorts',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Lightweight black athletic shorts detailed with white side stripes and curved piped trim.',
    image: '/assets/aistudio/colourblocked_women_sport_shorts_b37f2711.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'charcoal-grey-wide-fleece-shorts',
    name: 'Charcoal Grey Wide Fleece Shorts',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Boxy wide-leg dark grey heavyweight fleece shorts with tonal drawstring waist.',
    image: '/assets/aistudio/Welldone_Pants_Board_Short_-_Gkrimind_Short_Grey_Unisex_S_a780061f.jpg',
    featuredOnHome: true,
    isNew: true,
  },
  {
    id: 'essential-black-drawstring-shorts',
    name: 'Essential Black Drawstring Shorts',
    collection: 'casual',
    collectionLabel: 'Casual Garments',
    category: 'shorts',
    categoryLabel: 'Shorts',
    subtitle: 'Minimalist everyday black cotton shorts featuring metal-tipped drawstrings and side pockets.',
    image: '/assets/aistudio/1010847078908860189_19926788.jpg',
    featuredOnHome: true,
    isNew: true,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Direct Ordering on WhatsApp',
    description:
      'Tap any item to message us immediately for available sizes, colors, and fast dispatch without complicated checkout steps.',
  },
  {
    index: '02',
    title: 'Sportswear to Fashion Wear',
    description:
      'One destination covering football kits, gym apparel, footwear, training equipment, and everyday hoodies, shirts, and shorts.',
  },
  {
    index: '03',
    title: 'Built for Daily Wear & Play',
    description:
      'Focused on dependable stitching, breathable fabrics, and clean silhouettes designed to hold up on the pitch and in the street.',
  },
];

export function loadCustomProducts(): ProductItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_PRODUCTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomProducts(items: ProductItem[]): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(CUSTOM_PRODUCTS_STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function processImageToWhiteCanvas(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 600;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not prepare image canvas.'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const padding = 36;
        const maxW = canvas.width - padding * 2;
        const maxH = canvas.height - padding * 2;
        const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
        const drawW = Math.round(img.width * ratio);
        const drawH = Math.round(img.height * ratio);
        const dx = Math.round((canvas.width - drawW) / 2);
        const dy = Math.round((canvas.height - drawH) / 2);

        ctx.drawImage(img, dx, dy, drawW, drawH);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
