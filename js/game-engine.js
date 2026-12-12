
// ==========================================
// GAME ENGINE
// ==========================================

const GameEngine = {
  canvas: null,
  ctx: null,

  wave: 1,
  spawnedThisWave: 0,

  spawnTimer: 0,
  attackTimer: 0,

  lastTime: 0,
  running: false,
  gameOver: false,

  start(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    this.wave = 1;
    this.spawnedThisWave = 0;
    this.spawnTimer = 0;
    this.attackTimer = 0;
    this.lastTime = 0;
    this.gameOver = false;

    Tower.reset();
    Enemies.reset();
    AttackOrbs.reset();

    this.resize();

    // Initialize the interface
    this.updateWaveCounter();
    this.updateHPBar();

    window.addEventListener("resize", () => {
      this.resize();
      this.render();
    });

    this.running = true;
    requestAnimationFrame(this.loop.bind(this));
  },

  resize() {
    const dpr = window.devicePixelRatio || 1;

    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;

    this.canvas.style.width =
      `${window.innerWidth}px`;

    this.canvas.style.height =
      `${window.innerHeight}px`;

    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  loop(timestamp) {
    if (!this.running) return;

    if (this.lastTime === 0) {
      this.lastTime = timestamp;
    }

    let deltaTime =
      (timestamp - this.lastTime) / 1000;

    this.lastTime = timestamp;

    // Avoid enormous updates after a tab switch
    deltaTime = Math.min(deltaTime, 0.05);

    deltaTime *= GAME_CONFIG.gameSpeed;

    if (!this.gameOver) {
      this.update(deltaTime);
    }

    // Always render, including GAME OVER
    this.render();

    if (this.running) {
      requestAnimationFrame(this.loop.bind(this));
    }
  },

  update(deltaTime) {
    const totalEnemies = getEnemiesPerWave(this.wave);

    // Spawn enemies
    if (this.spawnedThisWave < totalEnemies) {
      this.spawnTimer += deltaTime;

      const spawnInterval =
        GAME_CONFIG.enemy.spawnInterval;

      if (this.spawnTimer >= spawnInterval) {
        this.spawnTimer -= spawnInterval;

        Enemies.spawn(this.wave);
        this.spawnedThisWave++;
      }
    }

    // Automatically fire at the nearest enemy
    if (Enemies.active.length > 0) {
      this.attackTimer += deltaTime;

      const attackInterval =
        1 / GAME_CONFIG.attackOrbs.attacksPerSecond;

      if (this.attackTimer >= attackInterval) {
        this.attackTimer -= attackInterval;

        const target = this.getNearestEnemy();

        if (target) {
          AttackOrbs.spawn(
            Tower.x,
            Tower.y,
            target
          );
        }
      }
    }

    // Move objects
    Enemies.update(deltaTime);
    AttackOrbs.update(deltaTime);

    // Resolve collisions
    Collision.checkOrbHits();
    Collision.checkTowerHits(deltaTime);

    // Update tower HP display
    this.updateHPBar();

    // Check tower survival
    if (Tower.hp <= 0) {
      Tower.hp = 0;
      this.gameOver = true;
      return;
    }

    // Start next wave when all enemies are defeated
    if (
      this.spawnedThisWave >= totalEnemies &&
      Enemies.active.length === 0
    ) {
      this.wave++;
      this.spawnedThisWave = 0;
      this.spawnTimer = 0;

      this.updateWaveCounter();
    }

    this.updateWaveCounter();
  },

  getNearestEnemy() {
    let nearest = null;
    let shortestDistance = Infinity;

    for (const enemy of Enemies.active) {
      const distance = Math.hypot(
        enemy.x - Tower.x,
        enemy.y - Tower.y
      );

      if (distance < shortestDistance) {
        shortestDistance = distance;
        nearest = enemy;
      }
    }

    return nearest;
  },

  updateWaveCounter() {
    const waveElement =
      document.getElementById("waveNumber");

    const enemyElement =
      document.getElementById("waveEnemies");

    if (waveElement) {
      waveElement.textContent =
        `Wave ${this.wave.toLocaleString("en-US")}`;
    }

    if (enemyElement) {
      enemyElement.textContent =
        `${getEnemiesPerWave(this.wave).toLocaleString("en-US")} Enemies`;
    }
  },

  updateHPBar() {
    const fill =
      document.getElementById("towerHPFill");

    const text =
      document.getElementById("towerHPText");

    const maxHP = GAME_CONFIG.tower.maxHP;
    const currentHP = Math.max(0, Tower.hp);

    const percentage = Math.max(
      0,
      Math.min(100, (currentHP / maxHP) * 100)
    );

    if (fill) {
      fill.style.width = `${percentage}%`;
    }

    if (text) {
      text.textContent =
        `${Math.ceil(currentHP)} / ${maxHP}`;
    }
  },

  render() {
    const ctx = this.ctx;

    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.fillStyle = GAME_CONFIG.background;
    ctx.fillRect(0, 0, width, height);

    Enemies.draw(ctx);
    Tower.draw(ctx);
    AttackOrbs.draw(ctx);

    // Version display
    const versionText =
      typeof GAME_VERSION !== "undefined"
        ? GAME_VERSION
        : "v0.0.0";

    ctx.fillStyle = GAME_CONFIG.version.color;
    ctx.font =
      `${GAME_CONFIG.version.height}px sans-serif`;

    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";

    ctx.fillText(versionText, 12, height - 12);

    // Game over display
    if (this.gameOver) {
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 40px Georgia";

      ctx.fillText(
        "GAME OVER",
        width / 2,
        height / 2 + Tower.radius + 45
      );
    }
  },
};
