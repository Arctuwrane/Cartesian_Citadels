
// ==========================================
// ATTACK ORB SYSTEM
// ==========================================

const AttackOrbs = {
  active: [],

  get speed() {
    return GAME_CONFIG.attackOrbs.speedCmPerSecond *
      PX_PER_CM;
  },

  spawn(x, y, target) {
    const dx = target.x - x;
    const dy = target.y - y;

    const distance = Math.hypot(dx, dy);

    if (distance === 0) return;

    this.active.push({
      x,
      y,

      // Fixed direction at firing time
      directionX: dx / distance,
      directionY: dy / distance,

      speed: this.speed,
      damage: GAME_CONFIG.attackOrbs.damage,
    });
  },

  update(deltaTime) {
    for (const orb of this.active) {
      orb.x += orb.directionX *
        orb.speed * deltaTime;

      orb.y += orb.directionY *
        orb.speed * deltaTime;
    }

    // Remove orbs outside the screen
    this.active = this.active.filter(orb =>
      orb.x >= 0 &&
      orb.x <= window.innerWidth &&
      orb.y >= 0 &&
      orb.y <= window.innerHeight
    );
  },

  draw(ctx) {
    const config = GAME_CONFIG.attackOrbs;

    for (const orb of this.active) {
      ctx.beginPath();

      ctx.arc(
        orb.x,
        orb.y,
        config.diameter / 2,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = config.fillColor;
      ctx.fill();

      ctx.lineWidth = config.borderWidth;
      ctx.strokeStyle = config.borderColor;
      ctx.stroke();
    }
  },

  reset() {
    this.active = [];
  },
};
