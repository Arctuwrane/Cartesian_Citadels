
// ==========================================
// COLLISION SYSTEM
// ==========================================

const Collision = {

  // Attack orb versus enemy
  checkOrbHits() {
    for (let i = AttackOrbs.active.length - 1; i >= 0; i--) {
      const orb = AttackOrbs.active[i];

      for (let j = Enemies.active.length - 1; j >= 0; j--) {
        const enemy = Enemies.active[j];

        const halfSize = enemy.size / 2;
        const orbRadius =
          GAME_CONFIG.attackOrbs.diameter / 2;

        const hit =
          Math.abs(orb.x - enemy.x) <= halfSize + orbRadius &&
          Math.abs(orb.y - enemy.y) <= halfSize + orbRadius;

        if (hit) {
          enemy.hp -= orb.damage;

          AttackOrbs.active.splice(i, 1);

          if (enemy.hp <= 0) {
            Enemies.remove(enemy);
          }

          break;
        }
      }
    }
  },

  // Enemy versus tower
  checkTowerHits(deltaTime) {
    for (const enemy of Enemies.active) {
      const dx = enemy.x - Tower.x;
      const dy = enemy.y - Tower.y;

      const distance = Math.hypot(dx, dy);

      const contactDistance =
        Tower.radius + enemy.size / 2;

      if (distance <= contactDistance) {

        // Keep enemy at tower perimeter
        if (distance > 0) {
          enemy.x = Tower.x +
            (dx / distance) * contactDistance;

          enemy.y = Tower.y +
            (dy / distance) * contactDistance;
        }

        // STR is damage per second
        Tower.takeDamage(
          enemy.str * deltaTime
        );
      }
    }
  },
};
