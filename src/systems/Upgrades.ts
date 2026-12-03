import type Phaser from 'phaser';
import { PLAYER, UPGRADES, WEAPON } from '../config';

export type UpgradeId = keyof typeof UPGRADES;

/** Lista dos itens na ordem em que aparecem na loja. */
export const UPGRADE_IDS = Object.keys(UPGRADES) as UpgradeId[];

/** Atributos do jogador que os itens da loja alteram. */
export interface PlayerStats {
  speed: number;
  maxHp: number;
  fireRateMs: number;
  bulletDamage: number;
}

/**
 * Chaves do registry com o saldo de souls e o nível de cada item.
 * A GameScene soma souls; a ShopScene gasta souls e sobe níveis.
 */
export const SHOP_KEYS = {
  souls: 'shop.souls',
  level: (id: UpgradeId): string => `shop.level.${id}`,
} as const;

/** Zera souls e níveis (início de partida). */
export function resetShop(registry: Phaser.Data.DataManager): void {
  registry.set(SHOP_KEYS.souls, 0);
  for (const id of UPGRADE_IDS) registry.set(SHOP_KEYS.level(id), 0);
}

export function getSouls(registry: Phaser.Data.DataManager): number {
  return (registry.get(SHOP_KEYS.souls) as number | undefined) ?? 0;
}

export function addSouls(registry: Phaser.Data.DataManager, amount: number): void {
  registry.set(SHOP_KEYS.souls, getSouls(registry) + amount);
}

export function getLevel(registry: Phaser.Data.DataManager, id: UpgradeId): number {
  return (registry.get(SHOP_KEYS.level(id)) as number | undefined) ?? 0;
}

/** Custo do próximo nível, ou null se o item já está no máximo. */
export function nextCost(registry: Phaser.Data.DataManager, id: UpgradeId): number | null {
  const level = getLevel(registry, id);
  const item = UPGRADES[id];
  if (level >= item.maxLevel) return null;
  return item.baseCost + item.costPerLevel * level;
}

/** Tenta comprar 1 nível do item. Retorna true se a compra deu certo. */
export function buyUpgrade(registry: Phaser.Data.DataManager, id: UpgradeId): boolean {
  const cost = nextCost(registry, id);
  if (cost === null || getSouls(registry) < cost) return false;
  registry.set(SHOP_KEYS.souls, getSouls(registry) - cost);
  registry.set(SHOP_KEYS.level(id), getLevel(registry, id) + 1);
  return true;
}

/** Atributos atuais: valores base do config.ts + bônus dos itens comprados. */
export function computeStats(registry: Phaser.Data.DataManager): PlayerStats {
  const bonus = (id: UpgradeId): number => getLevel(registry, id) * UPGRADES[id].perLevel;
  return {
    speed: PLAYER.speed + bonus('moveSpeed'),
    maxHp: PLAYER.maxHp + bonus('maxHp'),
    fireRateMs: WEAPON.fireRateMs + bonus('fireRate'),
    bulletDamage: WEAPON.damage + bonus('damage'),
  };
}
