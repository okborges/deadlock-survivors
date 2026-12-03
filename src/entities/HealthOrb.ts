import Phaser from 'phaser';
import { HEALTH_ORB, TEXTURES } from '../config';

/** Orbe de vida (bolinha com "+") que cai a cada X abates. Cura ao ser coletada. */
export class HealthOrb extends Phaser.Physics.Arcade.Sprite {
  /** Depois que o jogador chega perto, a orbe segue ele até ser coletada. */
  private attracted = false;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, TEXTURES.healthOrb);
  }

  /** Chamado ao (re)usar a orbe a partir do pool. */
  drop(x: number, y: number): void {
    this.attracted = false;
    this.enableBody(true, x, y, true, true);
    this.setVelocity(0, 0).setDepth(5);
  }

  /** Voa até o alvo se ele estiver perto (ou já tiver estado); senão fica parada. */
  follow(target: { x: number; y: number }): void {
    if (!this.attracted) {
      const dist = Phaser.Math.Distance.Between(this.x, this.y, target.x, target.y);
      if (dist > HEALTH_ORB.magnetRadius) return;
      this.attracted = true;
    }
    this.scene.physics.moveTo(this, target.x, target.y, HEALTH_ORB.magnetSpeed);
  }

  /** Para de seguir o jogador e fica no chão. */
  release(): void {
    this.attracted = false;
    this.setVelocity(0, 0);
  }

  collect(): void {
    this.disableBody(true, true);
  }
}
