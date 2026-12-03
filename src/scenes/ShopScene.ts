import Phaser from 'phaser';
import { UPGRADES } from '../config';
import {
  buyUpgrade,
  getLevel,
  getSouls,
  nextCost,
  UPGRADE_IDS,
  type UpgradeId,
} from '../systems/Upgrades';

/**
 * Loja: aberta com B durante a partida. O jogo fica pausado enquanto ela
 * está aberta. Compra com clique ou com as teclas 1, 2, 3...; fecha com B ou ESC.
 * Lê e grava souls/níveis no registry; quem abriu a loja aplica os atributos ao voltar.
 */
export class ShopScene extends Phaser.Scene {
  static readonly KEY = 'shop';

  /** Cena que fica pausada enquanto a loja está aberta. */
  private returnTo = '';
  private backdrop!: Phaser.GameObjects.Rectangle;
  private panel!: Phaser.GameObjects.Container;
  private soulsText!: Phaser.GameObjects.Text;
  private rows: { id: UpgradeId; text: Phaser.GameObjects.Text }[] = [];

  constructor() {
    super(ShopScene.KEY);
  }

  init(data: { returnTo: string }): void {
    this.returnTo = data.returnTo;
  }

  create(): void {
    const style: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'monospace',
      fontSize: '18px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 4,
    };

    this.backdrop = this.add.rectangle(0, 0, 1, 1, 0x000000, 0.7).setOrigin(0);
    this.panel = this.add.container(0, 0);

    const title = this.add.text(0, 0, 'LOJA', { ...style, fontSize: '32px' }).setOrigin(0.5, 0);
    this.soulsText = this.add.text(0, 44, '', { ...style, color: '#7cc8ff' }).setOrigin(0.5, 0);
    this.panel.add([title, this.soulsText]);

    this.rows = UPGRADE_IDS.map((id, i) => {
      const text = this.add
        .text(0, 90 + i * 56, '', { ...style, align: 'center' })
        .setOrigin(0.5, 0)
        .setInteractive({ useHandCursor: true })
        .on('pointerdown', () => this.buy(id))
        .on('pointerover', () => text.setTint(0xffe066))
        .on('pointerout', () => text.clearTint());
      this.panel.add(text);
      return { id, text };
    });

    const hint = this.add
      .text(0, 100 + UPGRADE_IDS.length * 56, 'clique ou aperte 1-4 para comprar · B/ESC fecha', {
        ...style,
        fontSize: '14px',
        color: '#bbbbbb',
      })
      .setOrigin(0.5, 0);
    this.panel.add(hint);

    const kb = this.input.keyboard!;
    kb.on('keydown-B', () => this.close());
    kb.on('keydown-ESC', () => this.close());
    kb.on('keydown', (event: KeyboardEvent) => {
      const index = Number(event.key) - 1;
      const id = UPGRADE_IDS[index];
      if (id) this.buy(id);
    });

    this.refresh();
  }

  update(): void {
    this.backdrop.setSize(this.scale.width, this.scale.height);
    this.panel.setPosition(this.scale.width / 2, Math.max(20, this.scale.height / 2 - 220));
  }

  private buy(id: UpgradeId): void {
    if (buyUpgrade(this.registry, id)) this.refresh();
    else this.cameras.main.shake(80, 0.004);
  }

  private refresh(): void {
    const souls = getSouls(this.registry);
    this.soulsText.setText(`Souls: ${souls}`);

    this.rows.forEach(({ id, text }, i) => {
      const item = UPGRADES[id];
      const level = getLevel(this.registry, id);
      const cost = nextCost(this.registry, id);
      const price = cost === null ? 'MÁXIMO' : `${cost} souls`;
      text.setText(
        `[${i + 1}] ${item.name}  nv ${level}/${item.maxLevel}  —  ${price}\n${item.description}`,
      );
      text.setColor(cost !== null && souls >= cost ? '#ffffff' : '#777777');
    });
  }

  private close(): void {
    this.scene.resume(this.returnTo);
    this.scene.stop();
  }
}
