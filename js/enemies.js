
// ==========================================
// ENEMY SYSTEM
// ==========================================

const Enemies = {
  active: [],

  spawn(wave) {
    const size = GAME_CONFIG.enemy.size;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Select a random screen edge
    const edge = Math.floor(Math.random() * 4);

    let x, y;

    if (edge === 0) {
      x = Math.random() * width;
      y = -size;
    } else if (edge === 1) {
      x = width + size;
      y = Math.random() * height;
    } else if (edge === 2) {
      x = Math.random() * width;
      y = height + size;
    } else {
      x = -size;
      y = Math.random() * height;
    }

    const dx = Tower.x - x;
    const dy = Tower.y - y;
    const distance = Math.hypot(dx, dy);

    this.active.push({
      x,
      y,

      directionX: dx / distance,
      directionY: dy / distance,

      hp: getEnemyHP(wave),
      maxHP: getEnemyHP(wave),

      str: getEnemySTR(wave),

      speed:
        GAME_CONFIG.enemy.speedCmPerSecond *
        PX_PER_CM,

      size: size,
    });
  },

  update(deltaTime) {
    for (const enemy of this.active) {
      enemy.x += enemy.directionX *
        enemy.speed * deltaTime;

      enemy.y += enemy.directionY *
        enemy.speed * deltaTime;
    }
  },

  draw(ctx) {
    const config = GAME_CONFIG.enemy;

    for (const enemy of this.active) {
      ctx.save();

      ctx.shadowColor = config.glowColor;
      ctx.shadowBlur = 12;

      ctx.strokeStyle = config.fillColor;
      ctx.lineWidth = 2;

      ctx.strokeRect(
        enemy.x - enemy.size / 2,
        enemy.y - enemy.size / 2,
        enemy.size,
        enemy.size
      );

      ctx.restore();
    }
  },

  remove(enemy) {
    const index = this.active.indexOf(enemy);

    if (index !== -1) {
      this.active.splice(index, 1);
    }
  },

  reset() {
    this.active = [];
  },
};

