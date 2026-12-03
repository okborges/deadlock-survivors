import Phaser from 'phaser';
import { HEALTH_ORB } from '../config';
import { HealthOrb } from '../entities/HealthOrb';
import type { Player } from '../entities/Player';

/**
 * Orbes de vida: a cada X abates cai uma. Com a vida cheia o jogador
 * não pega a orbe — ela fica no chão esperando.
 */
export class HealthDrops {
  readonly orbs: Phaser.Physics.Arcade.Group;
  private player: Player;
  private killsSinceDrop = 0;

  constructor(scene: Phaser.Scene, player: Player) {
    this.player = player;
    this.orbs = scene.physics.add.group({
      classType: HealthOrb,
      maxSize: HEALTH_ORB.poolSize,
      runChildUpdate: false,
    });

    scene.physics.add.overlap(player, this.orbs, (_p, o) => {
      const orb = o as HealthOrb;
      if (!orb.active || this.isPlayerFull()) return;
      orb.collect();
      player.heal(HEALTH_ORB.heal);
    });
  }

  /** Conta um abate; a cada X abates deixa uma orbe no local. */
  onEnemyKilled(x: number, y: number): void {
    this.killsSinceDrop++;
    if (this.killsSinceDrop < HEALTH_ORB.killsPerDrop) return;
    this.killsSinceDrop = 0;
    const orb = this.orbs.get(x, y) as HealthOrb | null;
    orb?.drop(x, y);
  }

  update(): void {
    const full = this.isPlayerFull();
    for (const obj of this.orbs.getChildren()) {
      const orb = obj as HealthOrb;
      if (!orb.active) continue;
      if (full) orb.release();
      else orb.follow(this.player);
    }
  }

  private isPlayerFull(): boolean {
    return this.player.hp >= this.player.maxHp;
  }
}
