/**
 * Levels module — manages canal layouts, lock gates, and level progression.
 */
export class Levels {
  constructor() {
    this.currentLevel = 1;
  }

  loadLevel(levelNumber) {
    this.currentLevel = levelNumber;
  }
}
