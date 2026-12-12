
// ==========================================
// CARTESIAN CITADELS - GAME CONFIGURATION
// ==========================================

// Physical unit conversion (96 DPI)
const PX_PER_CM = 37.7952755906;
const PX_PER_MM = 3.77952755906;

const GAME_CONFIG = {
  gameSpeed: 1.0,

  background: "#0c2859",

  // Tower settings
  tower: {
    maxHP: 100,
    diameter: 3 * PX_PER_CM,
    borderWidth: 2 * PX_PER_MM,
    fillColor: "#415a85",
    borderColor: "#c7e4db",
  },

  // Attack orb settings
  attackOrbs: {
    diameter: 3 * PX_PER_MM,
    borderWidth: 1 * PX_PER_MM,
    fillColor: "#415a85",
    borderColor: "#c7e4db",
    attacksPerSecond: 1,
    speedCmPerSecond: 0.8,
    damage: 1,
  },

  // Basic enemy settings
  enemy: {
    startingHP: 10,
    startingSTR: 1,
    speedCmPerSecond: 0.8,

    hpScaling: 1.002536,
    strScaling: 1.002075,

    size: 6 * PX_PER_MM,
    fillColor: "#ffffff",
    glowColor: "#5a52a3",

    spawnInterval: 1,
  },

  // Version display
  version: {
    color: "#ffffff",
    height: 0.25 * PX_PER_CM,
  },
};

// ==========================================
// WAVE ENEMY COUNT
// ==========================================

function getEnemiesPerWave(wave) {
  if (wave >= 9991) return 250;

  if (wave >= 7001) return 150;
  if (wave >= 4501) return 125;
  if (wave >= 3001) return 110;
  if (wave >= 2001) return 100;
  if (wave >= 1001) return 90;
  if (wave >= 501) return 80;
  if (wave >= 401) return 70;
  if (wave >= 351) return 60;
  if (wave >= 301) return 55;
  if (wave >= 251) return 50;
  if (wave >= 200) return 45;

  if (wave >= 181) return 44;
  if (wave >= 161) return 43;
  if (wave >= 141) return 42;
  if (wave >= 121) return 41;
  if (wave >= 100) return 40;

  // Waves 1-99:
  // 30 enemies at waves 1-9,
  // 31 at waves 10-19, etc.
  return 30 + Math.floor(wave / 10);
}

// ==========================================
// ENEMY STAT SCALING
// ==========================================

function getEnemyHP(wave) {
  return GAME_CONFIG.enemy.startingHP *
    Math.pow(GAME_CONFIG.enemy.hpScaling, wave - 1);
}

function getEnemySTR(wave) {
  return GAME_CONFIG.enemy.startingSTR *
    Math.pow(GAME_CONFIG.enemy.strScaling, wave - 1);
}
