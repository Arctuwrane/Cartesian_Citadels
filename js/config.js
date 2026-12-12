
const GAME_CONFIG = {
  // Game speed
  gameSpeed: 1.0,

  // Tower
  tower: {
    maxHP: 100,
  },

  // Basic enemy
  enemy: {
    startingHP: 10,
    startingSTR: 1,
    speedCmPerSecond: 0.8,

    hpScaling: 1.002536,
    strScaling: 1.002075,

    getHP(wave) {
      return this.startingHP *
        Math.pow(this.hpScaling, wave - 1);
    },

    getSTR(wave) {
      return this.startingSTR *
        Math.pow(this.strScaling, wave - 1);
    },
  },

  // Attack orbs
  attackOrbs: {
    attacksPerSecond: 1,
    speedCmPerSecond: 0.8,
    diameterMm: 3,
    borderWidthMm: 1,
    fillColor: "#415a85",
    borderColor: "#c7e4db",
  },
};
