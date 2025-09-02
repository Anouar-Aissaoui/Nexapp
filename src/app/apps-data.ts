export interface App {
  name: string;
  imageUrl: string;
  author: string;
  description: string;
  longDescription?: string;
  url: string;
  category: string;
  features?: string[];
  faq?: { q: string; a: string }[];
}

export const apps: App[] = [
  { 
    name: "Altstore", 
    imageUrl: "https://i.imgur.com/rq3p0eE.png", 
    author: "AppsGU", 
    description: "Sideload Any Apps To Your iPhone, iOS Device", 
    longDescription: "AltStore is an alternative app store for non-jailbroken iOS devices. It allows you to sideload apps that are not available on the App Store using your Apple ID. It's known for its robust and user-friendly approach to app sideloading.",
    url: "", 
    category: "Utilities",
    features: ["Sideload apps with your Apple ID", "Refreshes apps automatically in the background", "No jailbreak required", "Trusted and developer-friendly"],
    faq: [
      { q: "Is AltStore free to use?", a: "Yes, AltStore is completely free. You only need a free Apple Developer account to sign applications." },
      { q: "Does AltStore work on the latest iOS version?", a: "The developers work hard to keep AltStore updated with the latest versions of iOS. Always check their official site for compatibility." }
    ]
  },
  { 
    name: "Roblox Mod", 
    imageUrl: "https://i.imgur.com/ItBBn9z.png", 
    author: "AppsGU", 
    description: "Super Jump, God Mode, Fly and much more using this Roblox Mod Menu", 
    longDescription: "Unlock an enhanced Roblox experience with this powerful mod menu for iOS and Android. This tool gives you access to a range of cheats and features that let you explore games in a completely new way, giving you an edge and unlimited fun.",
    url: "https://appsgu.com/apps/RobloxMod.mobileconfig", 
    category: "Games",
    features: ["Super Jump: Leap over buildings in a single bound.", "God Mode: Become invincible and immune to all damage.", "Fly: Soar through the skies and explore maps from above.", "Wallhack: See players and objects through walls."],
    faq: [
        { q: "Is this Roblox Mod safe to use?", a: "While we ensure our files are secure, using mods in any online game carries a risk of being banned by the game's developers. Use it at your own discretion." },
        { q: "Does this mod work on all Roblox games?", a: "The features of the mod menu work on most, but not all, Roblox games. Compatibility may vary depending on the specific game's scripts and protections." },
        { q: "Do I need to root or jailbreak my device?", a: "No, this mod is designed to work on standard iOS and Android devices without the need for rooting or jailbreaking." }
    ]
  },
  { 
    name: "Instagram++", 
    imageUrl: "https://i.imgur.com/M5mKDJ8.png", 
    author: "AppsGU", 
    description: "View private Instagram accounts without following them, get unlimited followers, and much more", 
    url: "https://appsgu.com/apps/Instagram++.mobileconfig", 
    category: "Social" 
  },
  { 
    name: "Discord Nitro", 
    imageUrl: "https://i.imgur.com/tvz8mmU.png", 
    author: "AppsGU", 
    description: "Get Free Discord Nitro", 
    url: "https://appsgu.com/apps/DiscordNitro.mobileconfig", 
    category: "Social" 
  },
  { 
    name: "Cash App++", 
    imageUrl: "https://i.imgur.com/TvTJo5P.png", 
    author: "AppsGU", 
    description: "Get up to $1000 per day using the modded Cash App++ app.", 
    url: "https://appsgu.com/apps/CashApp++.mobileconfig", 
    category: "Finance" 
  },
  { 
    name: "Pokemon Go Spoofer", 
    imageUrl: "https://i.imgur.com/2X6jMHU.png", 
    author: "Plugin Installer", 
    description: "Spoofer, Teleport, Auto-Walk, Joystick, Auto Catch and more!", 
    url: "https://appsgu.com/apps/PokemonGo.mobileconfig", 
    category: "Games",
    features: ["GPS Spoofer: Change your location to anywhere in the world.", "Joystick Control: Walk around the map using an on-screen joystick.", "Auto-Walk: Set a route and have your character walk automatically.", "Auto Catch: Automatically catch Pokémon as you encounter them."]
  },
  { name: "DreameShort Coins", imageUrl: "https://i.imgur.com/qKcgXd2.png", author: "Plugin Installer", description: "Unlimited Coins & Bonuses", url: "", category: "Entertainment" },
  { name: "COD Mobile MOD Menu", imageUrl: "https://i.imgur.com/HJXUIFC.png", author: "MOD Installer", description: "Aimbot, SuperJump, Wallhack & MORE", url: "", category: "Games" },
  { name: "iRecovery", imageUrl: "https://i.imgur.com/MSsLgHs.png", author: "Plugin Installer", description: "Recover Permanently Deleted Photos & Videos", url: "", category: "Utilities" },
  { name: "eFootball 2024", imageUrl: "https://i.imgur.com/jnmtM3E.png", author: "MOD Installer", description: "Unlimited Money, GP VIP Features & Free Shopping", url: "", category: "Games" },
  { name: "FC Mobile 24/25", imageUrl: "https://i.imgur.com/FcTO2xT.png", author: "Plugin Installer", description: "Unlimited FC Points & Gems ~ iOS & Android", url: "", category: "Games" },
  { name: "Hamster Kombat++", imageUrl: "https://i.imgur.com/MVooQ0p.png", author: "Plugin Installer", description: "Unlimited Coins Plugin (WITHDRAW)", url: "", category: "Games" },
  { name: "Pocket FM VIP", imageUrl: "https://i.imgur.com/T5ffjfp.png", author: "Plugin Installer", description: "Get Unlimited Coins & VIP Membership", url: "", category: "Entertainment" },
  { name: "Delta Emulator", imageUrl: "https://i.imgur.com/BroSCkJ.png", author: "Emulator Installer", description: "Supports NES, SNES, N64, and DS & More", url: "", category: "Games" },
  { name: "ReelShort Coins", imageUrl: "https://i.imgur.com/SsA5Iit.png", author: "MOD Installer", description: "Unlimited Free Coins", url: "", category: "Entertainment" },
  { name: "DramaBox Coins", imageUrl: "https://i.imgur.com/xuRom2l.png", author: "Plugin Installer", description: "999999 DramaBox Coins Plugin iOS & Android", url: "", category: "Entertainment" },
  { name: "Baseball 9", imageUrl: "https://i.imgur.com/0UuAVIe.png", author: "MOD Installer", description: "Unlimited Coins, Gems & Energy (iOS & Android)", url: "", category: "Games" },
  { name: "Coin Master++", imageUrl: "https://i.imgur.com/URZtLI3.png", author: "AppsGU", description: "Get Free Spins and Coins in Coin Master", url: "https://appsgu.com/apps/CoinMaster++.mobileconfig", category: "Games" },
  { name: "Carbridge", imageUrl: "https://i.imgur.com/T1K28ua.png", author: "AppsGU", description: "Watch YouTube, Netflix In Your Car", url: "https://appsgu.com/apps/Carbridge.mobileconfig", category: "Entertainment" },
  { name: "Auto Clicker", imageUrl: "https://i.imgur.com/kzqYtze.png", author: "AppsGU", description: "Repeatedly clicks on any area/button for you", url: "https://appsgu.com/apps/AutoClicker.mobileconfig", category: "Utilities" },
  { name: "Monopoly Go++", imageUrl: "https://i.imgur.com/ahghT00.png", author: "Plugin Installer", description: "Unlimited Dice & Cash ~ Works on LIVE Servers", url: "https://appsgu.com/apps/MonopolyGo.mobileconfig", category: "Games" },
  { name: "HappyMod", imageUrl: "https://i.imgur.com/hqotR1k.png", author: "AppsGU", description: "Enables HappyMod on iOS App Store!", url: "https://appsgu.com/apps/HappyMod.mobileconfig", category: "Utilities" },
  { name: "Predictor Aviator", imageUrl: "https://i.imgur.com/4X35cFo.png", author: "MOD", description: "Full Download for Free on iOS & Android", url: "https://appsgu.com/apps/PredictorAviator.mobileconfig", category: "Games" },
  { name: "8 Ball Pool Aim Tool", imageUrl: "https://i.imgur.com/e7UBAZE.png", author: "MOD Installer", description: "Guideline tool and more!", url: "https://appsgu.com/apps/8BallPoolMod.mobileconfig", category: "Games" },
  { name: "Subway Surfers", imageUrl: "https://i.imgur.com/GvplWNR.png", author: "MOD", description: "Unlimited Everything!", url: "https://appsgu.com/apps/SubwaySurfers.mobileconfig", category: "Games" },
  { name: "Nulls Brawl", imageUrl: "https://i.imgur.com/Tlbk3pp.png", author: "MOD", description: "Null's Brawl Private Server for iOS & Android!", url: "https://appsgu.com/apps/NullsBrawl.mobileconfig", category: "Games" }
];
