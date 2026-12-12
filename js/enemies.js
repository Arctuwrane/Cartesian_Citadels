
// ==========================================
// ENEMY SYSTEM
// ==========================================

const Enemies = {
  active: [],

  // Distance beyond the screen where enemies spawn
  spawnMargin: 50,

  spawn(wave) {
    const size = GAME_CONFIG.enemy.size;
    const margin = this.spawnMargin;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Select a random screen edge
    const edge = Math.floor(Math.random() * 4);

    let x, y;

    if (edge === 0) {
      // Top
      x = Math.random() * width;
      y = -margin - size / 2;

    } else if (edge === 1) {
      // Right
      x = width + margin + size / 2;
      y = Math.random() * height;

    } else if (edge === 2) {
      // Bottom
      x = Math.random() * width;
      y = height + margin + size / 2;

    } else {
      // Left
      x = -margin - size / 2;
      y = Math.random() * height;
    }

    // Calculate fixed direction toward tower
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
