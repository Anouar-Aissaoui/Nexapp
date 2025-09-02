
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
    description: "Sideload any app on your iPhone or iOS device without jailbreak. AltStore is the leading alternative app store for iOS.", 
    longDescription: "AltStore revolutionizes the way you install apps on your iPhone and iPad. As a leading alternative app store for non-jailbroken iOS devices, it empowers you to sideload applications that aren't available on the official App Store. Using just your Apple ID, AltStore signs and installs apps directly onto your device. Its standout feature is the ability to automatically refresh your apps in the background, preventing them from expiring. This makes it a seamless and user-friendly solution for developers, testers, and users who want more control over their devices.",
    url: "", 
    category: "Utilities",
    features: [
      "Sideload IPA files with your Apple ID.", 
      "No jailbreak required, ensuring your device warranty remains intact.", 
      "Automatically refreshes app signatures in the background to prevent expiration.", 
      "Trusted and actively maintained by the developer, Riley Testut.",
      "Supports custom app sources for a wider variety of applications."
    ],
    faq: [
      { q: "Is AltStore free to use?", a: "Yes, AltStore is completely free to download and use. You only need a free Apple Developer account to sign and install applications." },
      { q: "Is AltStore safe for my iPhone?", a: "Yes, AltStore is widely considered safe. It uses Apple's own development tools to sign and install apps, a method intended for developers to test their own applications. It does not exploit any system vulnerabilities." },
      { q: "How does AltStore refresh apps?", a: "AltStore uses a companion desktop app, AltServer, which runs on your Mac or PC. As long as your device is on the same Wi-Fi network as your computer, AltServer will automatically refresh your apps in the background." },
      { q: "Does AltStore work on the latest iOS version?", a: "The AltStore team works diligently to maintain compatibility with the latest iOS versions. It's always a good practice to check the official AltStore website for the most current compatibility information." }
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
    description: "View private Instagram accounts without following them, get unlimited followers, and much more.",
    longDescription: "Instagram++ is a modified version of the official Instagram app that unlocks powerful features for a superior social media experience. This enhanced client allows you to view private profiles anonymously, download stories and reels directly to your device, and disable read receipts in direct messages. It gives you more control and freedom over how you use Instagram, all without needing to jailbreak your device.",
    url: "https://appsgu.com/apps/Instagram++.mobileconfig", 
    category: "Social",
    features: ["View private accounts without following", "Download photos, videos, and stories", "Copy comments and bios with ease", "Disable read receipts in DMs", "Anonymously view stories", "No in-app advertisements"],
    faq: [
        { q: "Can I get banned for using Instagram++?", a: "Using third-party modified apps is against Instagram's terms of service and can carry a risk of temporary or permanent account suspension. Use with caution." },
        { q: "Is Instagram++ available on the App Store?", a: "No, modified apps like this are not available on official app stores. They must be sideloaded onto your device using a service like AltStore or a similar method." },
        { q: "Do I need to delete the original Instagram app?", a: "It is highly recommended to delete the official Instagram app before installing Instagram++ to avoid conflicts and ensure the modified version works correctly." },
        { q: "How do I update Instagram++?", a: "Updates for modified apps must be downloaded and installed manually from the source you originally got them from. They will not update automatically through the App Store." }
    ]
  },
  { 
    name: "Discord Nitro", 
    imageUrl: "https://i.imgur.com/tvz8mmU.png", 
    author: "AppsGU", 
    description: "Get Free Discord Nitro",
    longDescription: "Unlock all the premium benefits of Discord Nitro without the subscription fee. This tool enables perks like custom emojis everywhere, higher quality streaming, larger file uploads, and unique profile customizations for free.",
    url: "https://appsgu.com/apps/DiscordNitro.mobileconfig", 
    category: "Social",
    features: ["Use custom emojis from any server", "Stream in HD quality", "Boost your favorite servers", "Upload larger files and images"],
     faq: [
        { q: "Is this a lifetime subscription?", a: "This tool provides access to Nitro features but is not an official subscription. It may require updates to continue working." },
        { q: "Is this safe for my Discord account?", a: "Using unofficial tools to get premium features is against Discord's terms of service and may pose a risk to your account. Proceed at your own discretion." }
    ]
  },
  { 
    name: "Cash App++", 
    imageUrl: "https://i.imgur.com/TvTJo5P.png", 
    author: "AppsGU", 
    description: "Get up to $1000 per day using the modded Cash App++ app.",
    longDescription: "Cash App++ is a modified version designed to provide users with bonus funds. It offers a unique opportunity to add extra money to your balance, which can be used like any other funds in your Cash App account.",
    url: "https://appsgu.com/apps/CashApp++.mobileconfig", 
    category: "Finance",
    features: ["Receive daily bonus funds", "Easy-to-use interface", "Works with existing Cash App accounts", "No complex procedures required"],
    faq: [
        { q: "Is this legal?", a: "The use of modified financial apps exists in a legal gray area and is against the terms of service of the original app. There are inherent risks involved." },
        { q: "How much can I actually receive?", a: "The amounts can vary and are not guaranteed. The app description suggests up to $1000, but this is a best-case scenario." }
    ]
  },
  { 
    name: "Pokemon Go Spoofer", 
    imageUrl: "https://i.imgur.com/2X6jMHU.png", 
    author: "Plugin Installer", 
    description: "Spoofer, Teleport, Auto-Walk, Joystick, Auto Catch and more!",
    longDescription: "The Pokemon Go Spoofer gives you the freedom to explore the world and catch Pokémon from the comfort of your home. With features like GPS teleportation, joystick movement, and auto-catching, you can play the game without any physical limitations.",
    url: "https://appsgu.com/apps/PokemonGo.mobileconfig", 
    category: "Games",
    features: ["GPS Spoofer: Change your location to anywhere in the world.", "Joystick Control: Walk around the map using an on-screen joystick.", "Auto-Walk: Set a route and have your character walk automatically.", "Auto Catch: Automatically catch Pokémon as you encounter them."],
    faq: [
        { q: "Will I get banned for using a spoofer?", a: "Spoofing is against Niantic's terms of service. While many users use it without issue, there is always a risk of receiving a warning or ban on your account." },
        { q: "Does this require a jailbroken or rooted device?", a: "No, this version is designed to be installed on standard, non-modified devices." }
    ]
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
