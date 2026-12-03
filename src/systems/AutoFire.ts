import Phaser from 'phaser';
import { WEAPON } from '../config';
import { Bullet } from '../entities/Bullet';
import type { Player } from '../entities/Player';

/** Dispara automaticamente na direção da mira do jogador. */
export class AutoFire {
  readonly bullets: Phaser.Physics.Arcade.Group;
  private scene: Phaser.Scene;
  private player: Player;
  private timer: Phaser.Time.TimerEvent;

  constructor(scene: Phaser.Scene, player: Player) {
    this.scene = scene;
    this.player = player;
    this.bullets = scene.physics.add.group({
      classType: Bullet,
      maxSize: WEAPON.poolSize,
      runChildUpdate: false,
    });
    this.timer = this.startTimer(WEAPON.fireRateMs);
  }

  /** Muda o intervalo entre tiros (recria o timer com o novo intervalo). */
  setFireRate(ms: number): void {
    if (ms === this.timer.delay) return;
    this.timer.remove();
    this.timer = this.startTimer(ms);
  }

  stop(): void {
    this.timer.remove();
  }

  private startTimer(delay: number): Phaser.Time.TimerEvent {
    return this.scene.time.addEvent({
      delay,
      loop: true,
      callback: () => {
        const player = this.player;
        if (player.isDead) return;
        const bullet = this.bullets.get(player.x, player.y) as Bullet | null;
        bullet?.fire(player.x, player.y, player.aimAngle);
      },
    });
  }
}
