// data.js
// Файл с данными для BeeBox.
// Можно добавлять сколько угодно игр в массив games.

const BeeBoxData = {
  // Версия формата — на случай будущих изменений
  version: 1,

  // Дата последнего обновления (необязательно)
  updated: "2026-12-25",

  // ===== Список игр =====
  games: [
    {
      name: "Counter-Strike 2",
      author: "Valve",
      steam: "https://store.steampowered.com/app/730/CounterStrike_2/"
    },
    {
      name: "Dota 2",
      author: "Valve",
      steam: "https://store.steampowered.com/app/570/Dota_2/"
    },
    {
      name: "Team Fortress 2",
      author: "Valve",
      steam: "https://store.steampowered.com/app/440/Team_Fortress_2/"
    },
    {
      name: "Portal 2",
      author: "Valve",
      steam: "https://store.steampowered.com/app/620/Portal_2/"
    },
    {
      name: "Half-Life 2",
      author: "Valve",
      steam: "https://store.steampowered.com/app/220/HalfLife_2/"
    },
    {
      name: "Minecraft",
      author: "Mojang Studios",
      steam: ""   // в Steam нет — оставляем пустым
    },
    {
      name: "Terraria",
      author: "Re-Logic",
      steam: "https://store.steampowered.com/app/105600/Terraria/"
    },
    {
      name: "Stardew Valley",
      author: "ConcernedApe",
      steam: "https://store.steampowered.com/app/413150/Stardew_Valley/"
    },
    {
      name: "Hollow Knight",
      author: "Team Cherry",
      steam: "https://store.steampowered.com/app/367520/Hollow_Knight/"
    },
    {
      name: "Celeste",
      author: "Maddy Makes Games",
      steam: "https://store.steampowered.com/app/504230/Celeste/"
    },
    {
      name: "Hades",
      author: "Supergiant Games",
      steam: "https://store.steampowered.com/app/1145360/Hades/"
    },
    {
      name: "The Witcher 3: Wild Hunt",
      author: "CD PROJEKT RED",
      steam: "https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/"
    },
    {
      name: "Cyberpunk 2077",
      author: "CD PROJEKT RED",
      steam: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/"
    },
    {
      name: "Elden Ring",
      author: "FromSoftware",
      steam: "https://store.steampowered.com/app/1245620/ELDEN_RING/"
    },
    {
      name: "Dark Souls III",
      author: "FromSoftware",
      steam: "https://store.steampowered.com/app/374320/DARK_SOULS_III/"
    },
    {
      name: "Among Us",
      author: "Innersloth",
      steam: "https://store.steampowered.com/app/945360/Among_Us/"
    },
    {
      name: "Rust",
      author: "Facepunch Studios",
      steam: "https://store.steampowered.com/app/252490/Rust/"
    },
    {
      name: "Garry's Mod",
      author: "Facepunch Studios",
      steam: "https://store.steampowered.com/app/400/Garrys_Mod/"
    },
    {
      name: "Left 4 Dead 2",
      author: "Valve",
      steam: "https://store.steampowered.com/app/550/Left_4_Dead_2/"
    },
    {
      name: "Apex Legends",
      author: "Respawn Entertainment",
      steam: "https://store.steampowered.com/app/1172470/Apex_Legends/"
    }
  ]
};

// Экспорт для использования в браузере / Node.js
if (typeof module !== "undefined" && module.exports) {
  module.exports = BeeBoxData;
}
