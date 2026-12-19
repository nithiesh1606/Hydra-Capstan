/**
 * Confluent-Canal Capstan — Main Entry Point
 * Initializes the responsive canvas, modules, and requestAnimationFrame game loop.
 */
import { Player } from './player.js';
import { Barge } from './barge.js';
import { Capstan } from './capstan.js';
import { Physics } from './physics.js';
import { Levels } from './levels.js';
import { UI } from './ui.js';

class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');

    this.physics = new Physics();
    this.levels = new Levels();
    this.ui = new UI();

    this.player = new Player(0, 0);
    this.barge = new Barge(0, 0);
    this.capstan = new Capstan(0, 0);

    this.lastTime = 0;
    this.elapsed = 0;
    this.rafId = null;

    this.resize = this.resize.bind(this);
    this.loop = this.loop.bind(this);
  }

  init() {
    this.resize();
    window.addEventListener('resize', this.resize);
    this.ui.setStatus('Running');
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.canvas.width = Math.floor(width * dpr);
    this.canvas.height = Math.floor(height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.width = width;
    this.height = height;
  }

  update(dt) {
    this.elapsed += dt;
    this.player.update(dt);
    this.barge.update(dt);
    this.capstan.update(dt);
    this.physics.update(dt);
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Dark aquatic canal background
    const grad = ctx.createLinearGradient(0, 0, 0, this.height);
    grad.addColorStop(0, '#071a26');
    grad.addColorStop(0.5, '#0b293b');
    grad.addColorStop(1, '#05131c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Subtle animated canal current lines
    ctx.save();
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.08)';
    ctx.lineWidth = 1.5;
    const spacing = 48;
    const offset = (this.elapsed * 24) % spacing;
    for (let y = offset; y < this.height; y += spacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }
    ctx.restore();

    // Render foundational entities
    this.barge.render(ctx);
    this.capstan.render(ctx);
    this.player.render(ctx);
  }

  loop(timestamp) {
    const dt = Math.min((timestamp - this.lastTime) / 1000, 0.1);
    this.lastTime = timestamp;

    this.update(dt);
    this.render();

    this.rafId = requestAnimationFrame(this.loop);
  }
}

const game = new Game();
game.init();
