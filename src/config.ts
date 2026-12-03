/**
 * Todas as constantes de balanceamento ficam aqui.
 * Quer deixar o jogo mais fácil/difícil? Mexa só neste arquivo.
 */

export const PLAYER = {
  width: 16,
  height: 24,
  speed: 160, // pixels por segundo
  maxHp: 100,
  invulnerableMs: 500, // tempo sem tomar dano depois de ser atingido
  color: 0x4aa3ff,
} as const;

export const WEAPON = {
  fireRateMs: 300, // intervalo entre tiros automáticos
  bulletSpeed: 420,
  bulletLifespanMs: 1200,
  bulletSize: 4,
  bulletColor: 0xffe066,
  damage: 1,
  poolSize: 60, // máximo de projéteis na tela ao mesmo tempo
} as const;

export const ENEMY = {
  // Spritesheet em public/assets/sprites/enemy-sentinel.png (4 quadros de 16x16).
  sprite: 'assets/sprites/enemy-sentinel.png',
  frameWidth: 16,
  frameHeight: 16,
  walkFrames: 4,
  walkFrameMs: 200, // duração de cada quadro da animação de andar
  bodyWidth: 10, // hitbox menor que o desenho, para colisões mais justas
  bodyHeight: 14,
  speed: 70,
  maxHp: 3,
  contactDamage: 10,
  maxAlive: 300,
} as const;

/** Barra de vida vertical ao lado de cada inimigo. */
export const ENEMY_HP_BAR = {
  width: 2,
  height: 12,
  offsetX: 10, // distância do centro do inimigo até a barra (para a direita)
  offsetY: -1, // posição vertical do centro da barra em relação ao inimigo
  color: 0xff3030,
  backgroundColor: 0x2a0a0a,
} as const;

export const SPAWNER = {
  startIntervalMs: 900, // intervalo inicial entre inimigos
  minIntervalMs: 150, // intervalo mínimo (dificuldade máxima)
  intervalDecayPerSecond: 8, // quantos ms o intervalo diminui a cada segundo de jogo
  spawnMargin: 60, // distância extra fora da tela onde os inimigos nascem
} as const;

/** Souls: a moeda do jogo, gasta na loja. */
export const SOULS = {
  killReward: 1, // souls ganhas na hora, ao matar um inimigo
  orbValue: 1, // souls ganhas ao coletar a bolinha que o inimigo deixa cair
  orbSize: 6, // diâmetro da bolinha, em pixels
  orbColor: 0x3fa9ff,
  orbHighlightColor: 0xc8ecff,
  magnetRadius: 40, // a partir desta distância a bolinha voa até o jogador
  magnetSpeed: 260,
  poolSize: 400, // máximo de bolinhas no chão ao mesmo tempo
} as const;

/** Orbe de vida: cai a cada X abates e cura o jogador ao ser coletado. */
export const HEALTH_ORB = {
  killsPerDrop: 10, // a cada quantos abates cai uma orbe
  heal: 10, // quanto de vida a orbe restaura
  size: 10, // diâmetro da bolinha, em pixels
  color: 0xe8384f,
  plusColor: 0xffffff,
  magnetRadius: 40, // a partir desta distância a orbe voa até o jogador (só se ele estiver ferido)
  magnetSpeed: 260,
  poolSize: 50,
} as const;

/**
 * Itens da loja (tecla B). Cada compra sobe 1 nível do item.
 * Custo do nível N (começando em 0) = baseCost + costPerLevel * N.
 */
export const UPGRADES = {
  fireRate: {
    name: 'Velocidade de tiro',
    description: '-25 ms entre tiros',
    baseCost: 5,
    costPerLevel: 5,
    maxLevel: 8,
    perLevel: -25, // somado a WEAPON.fireRateMs
  },
  damage: {
    name: 'Dano do projétil',
    description: '+1 de dano',
    baseCost: 8,
    costPerLevel: 6,
    maxLevel: 10,
    perLevel: 1, // somado a WEAPON.damage
  },
  moveSpeed: {
    name: 'Velocidade',
    description: '+15 de velocidade de movimento',
    baseCost: 5,
    costPerLevel: 4,
    maxLevel: 8,
    perLevel: 15, // somado a PLAYER.speed
  },
  maxHp: {
    name: 'Mais vida',
    description: '+20 de vida máxima (e cura 20)',
    baseCost: 6,
    costPerLevel: 4,
    maxLevel: 10,
    perLevel: 20, // somado a PLAYER.maxHp
  },
} as const;

export const WORLD = {
  grassTileSize: 16,
} as const;

export const CAMERA = {
  zoom: 2, // 2 = cada pixel da arte vira 2x2 na tela (visual pixel art)
} as const;

/** Chaves das texturas geradas em textures.ts */
export const TEXTURES = {
  grass: 'grass',
  player: 'player',
  gun: 'gun',
  enemy: 'enemy',
  bullet: 'bullet',
  soul: 'soul',
  healthOrb: 'health-orb',
} as const;

/** Chaves das animações criadas em GameScene. */
export const ANIMS = {
  enemyWalk: 'enemy-walk',
} as const;
