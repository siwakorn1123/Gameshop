export interface Product {
  id: string;
  game: 'PUBG' | 'VALORANT' | 'LOL';
  title: string;
  price: number;
  originalPrice: number;
  rank: string;
  rankClass: string; // Tailwind class for styling rank badge
  level: number;
  skinsCount: number;
  skins: string[];
  features: string[];
  image: string;
  ownerName: string;
  verified: boolean;
  changeName: boolean;
  region: string;
  description: string;
  emailLinked: boolean;
  createdAt: string;
  sold?: boolean;
}

export const mockProducts: Product[] = [
  {
    id: 'val-1',
    game: 'VALORANT',
    title: 'VALORANT Radiant Account | Champions Vandal + Prime + Reaver | All Agents',
    price: 4500,
    originalPrice: 6200,
    rank: 'Radiant',
    rankClass: 'from-amber-400 to-yellow-600 text-black font-bold shadow-amber-500/30',
    level: 184,
    skinsCount: 52,
    skins: [
      'Champions 2023 Vandal (Max Level)',
      'Prime Vandal (Max Level)',
      'Reaver Vandal',
      'Kuronami Vandal',
      'Spectrum Phantom',
      'Reaver Sheriff',
      'Kuronami No Yaiba (Knife)',
      'Valorant Go! Vol.1 Knife'
    ],
    features: ['All Agents Unlocked', 'Email Change Available', 'No Ban History', 'Name Change Ready'],
    image: '/valorant_cover.png',
    ownerName: 'ViperMain99',
    verified: true,
    changeName: true,
    region: 'AP (Asia Pacific)',
    description: 'This is a premium high-tier Radiant account with some of the most sought-after skins including Champions 2023 and Kuronami. Comes with full email access and name change availability. Perfect for serious players looking to jump straight into high-rank matches.',
    emailLinked: false,
    createdAt: '2026-06-10T12:00:00Z'
  },
  {
    id: 'val-2',
    game: 'VALORANT',
    title: 'Ascendant II Account | RGX Vandal + Sovereign Sword | Budget High-Tier',
    price: 1890,
    originalPrice: 2400,
    rank: 'Ascendant II',
    rankClass: 'from-emerald-400 to-teal-700 text-white font-semibold shadow-emerald-500/20',
    level: 92,
    skinsCount: 18,
    skins: [
      'RGX 11z Pro Vandal',
      'Sovereign Sword',
      'Ion Phantom',
      'Reaver Ghost'
    ],
    features: ['22/24 Agents Unlocked', 'Email Change Available', 'Clean Account', 'Name Change In 14 Days'],
    image: '/valorant_cover.png',
    ownerName: 'JettFuel',
    verified: false,
    changeName: false,
    region: 'AP (Asia Pacific)',
    description: 'Great competitive account at Ascendant II. Has essential premium skins like RGX Vandal and Ion Phantom. Name change will be available in 2 weeks. Full email transfer.',
    emailLinked: false,
    createdAt: '2026-06-12T15:30:00Z'
  },
  {
    id: 'val-3',
    game: 'VALORANT',
    title: 'VALORANT Starter Account | Gold 3 | Prime Vandal + BP Skins',
    price: 750,
    originalPrice: 990,
    rank: 'Gold III',
    rankClass: 'from-yellow-500 to-amber-700 text-white shadow-yellow-500/15',
    level: 45,
    skinsCount: 12,
    skins: [
      'Prime Vandal',
      'Prism III Axe',
      'Spitfire Ghost'
    ],
    features: ['18/24 Agents Unlocked', 'Email Change Available', 'Name Change Ready'],
    image: '/valorant_cover.png',
    ownerName: 'ChamberRich',
    verified: true,
    changeName: true,
    region: 'AP (Asia Pacific)',
    description: 'Nice starter account for someone looking to practice in mid ranks. Has Prime Vandal, the best skin for sound cue and aim! Full email access.',
    emailLinked: false,
    createdAt: '2026-06-15T09:15:00Z'
  },
  {
    id: 'pubg-1',
    game: 'PUBG',
    title: 'PUBG Conqueror Account | M416 Glacier (Max Lvl) + Beryl (Lvl 4) | Super Rare Outfits',
    price: 8900,
    originalPrice: 12000,
    rank: 'Conqueror',
    rankClass: 'from-orange-500 to-red-600 text-white font-bold shadow-orange-500/30',
    level: 82,
    skinsCount: 145,
    skins: [
      'M416 Glacier (Level 7 - Max Upgrade)',
      'Beryl M762 - Punk Rocker (Level 4)',
      'AWM - Godzilla (Level 3)',
      'Full Blood Raven X-Suit (Level 4)',
      'Golden Pharaoh X-Suit (Level 2)'
    ],
    features: ['Conqueror Frame Season 19', 'M416 Glacier Maxed', 'X-Suits Included', 'Name Change card in inventory'],
    image: '/pubg_cover.png',
    ownerName: 'ChickenDinnerPro',
    verified: true,
    changeName: true,
    region: 'Global',
    description: 'Extremely rare high-end PUBG account featuring a fully maxed out M416 Glacier skin and multiple X-Suits. Perfect for collectors and top-tier players. Comes with the Conqueror Frame. Full clean linked login.',
    emailLinked: false,
    createdAt: '2026-06-11T18:00:00Z'
  },
  {
    id: 'pubg-2',
    game: 'PUBG',
    title: 'PUBG Master Account | M416 Glacier (Lvl 2) + 80+ Weapon Skins',
    price: 3200,
    originalPrice: 4500,
    rank: 'Master',
    rankClass: 'from-purple-500 to-indigo-700 text-white font-semibold shadow-purple-500/20',
    level: 74,
    skinsCount: 88,
    skins: [
      'M416 Glacier (Level 2 - Kill Effect)',
      'Kar98k - Dragon Hunter',
      'Groza - Forest Warrior'
    ],
    features: ['Master Tier S22', 'M416 Glacier Lvl 2', 'Clean Account History', 'Name Change Ready'],
    image: '/pubg_cover.png',
    ownerName: 'ShroudFanboy',
    verified: false,
    changeName: true,
    region: 'Southeast Asia',
    description: 'Awesome PUBG account with a Level 2 M416 Glacier skin (has custom kill effect). Lots of clothing skins and vehicle skins. Name change card available.',
    emailLinked: false,
    createdAt: '2026-06-13T22:10:00Z'
  },
  {
    id: 'pubg-3',
    game: 'PUBG',
    title: 'PUBG Budget Account | Diamond I | 30+ Weapon Skins | Battlepass S24',
    price: 950,
    originalPrice: 1300,
    rank: 'Diamond I',
    rankClass: 'from-blue-400 to-indigo-600 text-white shadow-blue-500/15',
    level: 52,
    skinsCount: 34,
    skins: [
      'M416 - Neon Punk',
      'SCAR-L - Gold Plate',
      'Uzi - Digital Zebra'
    ],
    features: ['Level 52', 'Full Battlepass S24 Completed', 'Instant Delivery'],
    image: '/pubg_cover.png',
    ownerName: 'PochinkiLover',
    verified: true,
    changeName: true,
    region: 'Southeast Asia',
    description: 'Perfect budget entry account for PUBG. Lots of basic skins, neon skins, and level 50+ stats. Safe account with full transfer info.',
    emailLinked: false,
    createdAt: '2026-06-15T14:20:00Z'
  },
  {
    id: 'lol-1',
    game: 'LOL',
    title: 'LOL Challenger Account | 350+ Skins | Elementalist Lux + Hextech Annie | All Champs',
    price: 7900,
    originalPrice: 11000,
    rank: 'Challenger',
    rankClass: 'from-cyan-400 via-blue-500 to-purple-600 text-white font-bold shadow-blue-500/40 animate-pulse',
    level: 342,
    skinsCount: 352,
    skins: [
      'Elementalist Lux (Ultimate)',
      'DJ Sona (Ultimate)',
      'Hextech Annie (Mythic/Gemstone)',
      'Soulstealer Vayne (Mythic/Gemstone)',
      'Pulsefire Ezreal',
      'God-King Darius',
      'Project: Ashe (Legendary)'
    ],
    features: ['Challenger Border', '165/165 Champions', '200,000 Blue Essence', 'Name Change Card Available'],
    image: '/lol_cover.png',
    ownerName: 'FakerNephew',
    verified: true,
    changeName: true,
    region: 'TH (Thailand)',
    description: 'An absolute dream account for League of Legends. Challenger tier with an incredible collection of 350+ skins including Ultimate and rare Hextech Mythics. Full owner credentials, verified store account.',
    emailLinked: false,
    createdAt: '2026-06-09T08:00:00Z'
  },
  {
    id: 'lol-2',
    game: 'LOL',
    title: 'Diamond IV Account | 150+ Champions | 120 Skins | High MMR (+28 LP)',
    price: 2600,
    originalPrice: 3500,
    rank: 'Diamond IV',
    rankClass: 'from-indigo-400 to-blue-700 text-white font-semibold shadow-indigo-500/20',
    level: 165,
    skinsCount: 122,
    skins: [
      'High Noon Lucian (Legendary)',
      'Dawnbringer Riven (Legendary)',
      'Project: Vayne',
      'Star Guardian Jinx'
    ],
    features: ['152 Champions Unlocked', 'High MMR Account (+28 LP / Win)', 'Email Change Available', 'Name Change Ready'],
    image: '/lol_cover.png',
    ownerName: 'MidGapOnly',
    verified: false,
    changeName: true,
    region: 'TH (Thailand)',
    description: 'Great ranked account with excellent MMR. You will climb super fast with +28LP per win. Tons of popular legendary skins and champions unlocked.',
    emailLinked: false,
    createdAt: '2026-06-14T11:45:00Z'
  },
  {
    id: 'lol-3',
    game: 'LOL',
    title: 'LOL Starter Account | Emerald IV | 80 Champions | 45 Skins',
    price: 1100,
    originalPrice: 1500,
    rank: 'Emerald IV',
    rankClass: 'from-emerald-400 to-green-700 text-white shadow-emerald-500/15',
    level: 89,
    skinsCount: 45,
    skins: [
      'Yasuo - Nightbringer',
      'Zed - Galaxy Slayer (Legendary)',
      'Lee Sin - Muay Thai'
    ],
    features: ['80 Champions', 'Name Change Ready', 'Email Change Ready'],
    image: '/lol_cover.png',
    ownerName: 'YasuoIsScience',
    verified: true,
    changeName: true,
    region: 'TH (Thailand)',
    description: 'Emerald IV starter account. Ready for ranked matches, includes Yasuo Nightbringer and Lee Sin Muay Thai. Safe and clean.',
    emailLinked: false,
    createdAt: '2026-06-16T10:00:00Z'
  }
];

export const gameStats = {
  PUBG: {
    playersCount: '2.5M+',
    accountsSold: '1,240+',
    rating: '4.8/5.0',
    activeListings: 142,
    color: '#EAB308', // Amber 500
    bgGlow: 'rgba(234, 179, 8, 0.15)'
  },
  VALORANT: {
    playersCount: '4.0M+',
    accountsSold: '2,850+',
    rating: '4.9/5.0',
    activeListings: 298,
    color: '#EF4444', // Red 500
    bgGlow: 'rgba(239, 68, 68, 0.15)'
  },
  LOL: {
    playersCount: '8.0M+',
    accountsSold: '5,120+',
    rating: '4.9/5.0',
    activeListings: 412,
    color: '#3B82F6', // Blue 500
    bgGlow: 'rgba(59, 130, 246, 0.15)'
  }
};
