import Phaser from 'phaser';
import { SOULS } from '../config';
import { Soul } from '../entities/Soul';
import type { Player } from '../entities/Player';
import { addSouls } from './Upgrades';

/**
 * Souls que caem dos inimigos: cria as bolinhas, puxa para o jogador
 * quando ele passa perto e soma no saldo ao coletar.
 */
export class SoulDrops {
  readonly souls: Phaser.Physics.Arcade.Group;
  private scene: Phaser.Scene;
  private player: Player;

  constructor(scene: Phaser.Scene, player: Player) {
    this.scene = scene;
    this.player = player;
    this.souls = scene.physics.add.group({
      classType: Soul,
      maxSize: SOULS.poolSize,
      runChildUpdate: false,
    });

    scene.physics.add.overlap(player, this.souls, (_p, s) => {
      const soul = s as Soul;
      if (!soul.active) return;
      soul.collect();
      addSouls(this.scene.registry, SOULS.orbValue);
    });
  }

  /** Deixa uma bolinha no chão (se o pool estiver cheio, não cai nada). */
  drop(x: number, y: number): void {
    const soul = this.souls.get(x, y) as Soul | null;
    soul?.drop(x, y);
  }

  update(): void {
    for (const obj of this.souls.getChildren()) {
      const soul = obj as Soul;
      if (soul.active) soul.follow(this.player);
    }
  }
}
