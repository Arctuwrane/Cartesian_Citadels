
const AttackOrbs = {
  // Physical dimensions
  diameter: 3 * 3.77952755906, // 3 mm
  borderWidth: 1 * 3.77952755906, // 1 mm

  // Colors matching the octagonal tower
  fillColor: "#415a85",
  borderColor: "#c7e4db",

  // Initial firing speed
  attacksPerSecond: 1,

  // Active orbs
  active: [],

  // Create a new orb at the tower's center
  spawn(x, y, target) {
    this.active.push({
      x,
      y,
      target,
      speed: 0,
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
  },
};

