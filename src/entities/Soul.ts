import Phaser from 'phaser';
import { SOULS, TEXTURES } from '../config';

/** Bolinha azul que o inimigo deixa cair ao morrer. Vale souls ao ser coletada. */
export class Soul extends Phaser.Physics.Arcade.Sprite {
  /** Depois que o jogador chega perto, a bolinha segue ele até ser coletada. */
  private attracted = false;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, TEXTURES.soul);
  }

  /** Chamado ao (re)usar a bolinha a partir do pool. */
  drop(x: number, y: number): void {
    this.attracted = false;
    this.enableBody(true, x, y, true, true);
    this.setVelocity(0, 0).setDepth(5);
  }

  /** Voa até o alvo se ele estiver perto (ou já tiver estado). */
  follow(target: { x: number; y: number }): void {
    if (!this.attracted) {
      const dist = Phaser.Math.Distance.Between(this.x, this.y, target.x, target.y);
      if (dist > SOULS.magnetRadius) return;
      this.attracted = true;
    }
    this.scene.physics.moveTo(this, target.x, target.y, SOULS.magnetSpeed);
  }

  collect(): void {
    this.disableBody(true, true);
  }
}
