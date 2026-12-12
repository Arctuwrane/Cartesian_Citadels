
const AttackOrbs = {
  // Physical dimensions
  diameter: 3 * PX_PER_MM,
  borderWidth: 1 * PX_PER_MM,

  // Colors matching the octagonal tower
  fillColor: "#415a85",
  borderColor: "#c7e4db",

  // Attack frequency
  attacksPerSecond: 1,

  // Orb movement speed
  speedCmPerSecond: 0.8,

  // Active orbs
  active: [],

  // Create a new orb at the tower's center
  spawn(x, y, target) {
    this.active.push({
      x,
      y,
      target,
      directionX: 0,
      directionY: 0
    });
  },

  // Draw an orb
  draw(ctx, orb) {
    ctx.beginPath();
    ctx.arc(
      orb.x,
      orb.y,
      this.diameter / 2,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = this.fillColor;
    ctx.fill();

    ctx.lineWidth = this.borderWidth;
    ctx.strokeStyle = this.borderColor;
    ctx.stroke();
  }
};
