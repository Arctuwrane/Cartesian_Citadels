
// ==========================================
// TOWER SYSTEM
// ==========================================

const Tower = {
  hp: GAME_CONFIG.tower.maxHP,

  get x() {
    return window.innerWidth / 2;
  },

  get y() {
    return window.innerHeight / 2;
  },

  get radius() {
    return GAME_CONFIG.tower.diameter / 2;
  },

  draw(ctx) {
    const sides = 8;
    const angleOffset = Math.PI / 8;

    ctx.beginPath();

    for (let i = 0; i < sides; i++) {
      const angle = angleOffset +
        (i * 2 * Math.PI) / sides;

      const vx = this.x + this.radius * Math.cos(angle);
      const vy = this.y + this.radius * Math.sin(angle);

      if (i === 0) {
        ctx.moveTo(vx, vy);
      } else {
        ctx.lineTo(vx, vy);
      }
    }

    ctx.closePath();

    ctx.fillStyle = GAME_CONFIG.tower.fillColor;
    ctx.fill();

    ctx.lineWidth = GAME_CONFIG.tower.borderWidth;
    ctx.strokeStyle = GAME_CONFIG.tower.borderColor;
    ctx.stroke();
  },

  takeDamage(amount) {
    this.hp = Math.max(0, this.hp - amount);
  },

  reset() {
    this.hp = GAME_CONFIG.tower.maxHP;
  },
};

