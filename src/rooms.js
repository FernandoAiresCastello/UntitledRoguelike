const rooms = {};

rooms.debugForestWest = {
	title: "Debug Forest - West",
	description: "This forest is used for debugging purposes.",
	tiles: [
		commonTiles.forestFloor,
		commonTiles.forestTree,
		commonTiles.shallowWater
	],
	layout: [
		1,1,1,1,1,0,1,1,1,1,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		2,2,2,2,2,2,2,2,2,2,2,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,0,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,1,1,1,1,1,1,1,1,1,1
	],
	objects: [
		new Item(ItemType.LIGHT_ORB, 6, 2),
		new Item(ItemType.SHOVEL, 8, 2),
		new Item(ItemType.WOODEN_SWORD, 4, 2),
		new Enemy(EnemyType.BLUE_SLIME, 7, 6),
		new Enemy(EnemyType.GREEN_SLIME, 9, 6),
		new Robot(RobotType.DBG_WELCOME_SIGN, 4, 6),
		new Robot(RobotType.DBG_BURIED_GOLD, 2, 2),
		new Robot(RobotType.SILVER_LOCK, 10, 4),
	]
}

rooms.debugForestEast = {
	title: "Debug Forest - East",
	description: "This forest is used for debugging purposes.",
	tiles: [
		commonTiles.forestFloor,
		commonTiles.forestTree,
		commonTiles.shallowWater,
		{
			frame0: { gfx: "10101038387c7c00", fgc: "#c9c9c9", bgc: "#061" },
			damage: { msg: "The spikes pierce your body!", amount: 5 }
		}
	],
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,2,2,0,0,0,1,
		1,0,0,0,2,2,2,2,0,0,1,
		2,2,2,2,2,2,2,2,2,0,1,
		1,0,0,0,2,2,2,2,0,0,1,
		1,0,0,0,0,2,2,0,0,0,1,
		0,0,0,0,0,0,0,3,3,0,1,
		1,0,0,0,0,0,0,3,3,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,1,1,1,1,1,1,1,1,1,1
	],
	objects: [
		new Robot(RobotType.DBG_WARP_1, 1, 1),
		new Item(ItemType.POTION, 2, 6)
	]
}

rooms.darkVoid = {
	title: "Void",
	description: "You are in a dark, empty void.",
	tiles: [
		{ frame0: { gfx: "01010101010101ff", fgc: "#000000", bgc: "#000000" } }
	],
	layout: [
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0
	],
	roomDamage: { msg: "The darkness consumes your soul...", amount: 1, steps: 3 },
	objects: [
	]
}

rooms.whiteVoid = {
	title: "White Void",
	description: "You are in a white, empty void.",
	tiles: [
		{ frame0: { gfx: "ffffffffffffffff", fgc: "#ffffff", bgc: "#000000" } }
	],
	layout: [
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0
	],
	objects: [
	]
}

rooms.wiseOldManHut = {
	title: "Wise Old Man's Hut",
	tiles: [
		{ frame0: { gfx: "0000000000000000", fgc: "#ffffff", bgc: "#da8609" } },
		{
			solid: true,
			frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#ff9900", bgc: "#a7811a" }
		},
		{ frame0: { gfx: "8844221188442211", fgc: "#a02a2a", bgc: "#7c2121" } }
	],
	layout: [
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,1,1,1,1,1,1,1,0,0,
		0,0,1,2,2,2,2,2,1,0,0,
		0,0,1,2,2,2,2,2,1,0,0,
		0,0,1,2,2,2,2,2,1,0,0,
		0,0,1,2,2,2,2,2,1,0,0,
		0,0,1,2,2,2,2,2,1,0,0,
		0,0,1,1,1,2,1,1,1,0,0,
		0,0,0,0,1,2,1,0,0,0,0,
		0,0,0,0,1,2,1,0,0,0,0
	],
	objects: [
		new Robot(RobotType.INFO_DUMP, 5, 5)
	]
}

rooms.goldVault = {
	title: "Gold Vault",
	tiles: [
		{ frame0: { gfx: "fefffefffefffeab", fgc: "#b32cac", bgc: "#ba1bcf" } },
		{
			solid: true,
			frame0: { gfx: "fffec0dcdcdcc080", fgc: "#fbff00", bgc: "#9c9e0d" }
		}
	],
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,1,1,1,1,0,1,1,1,1,1
	],
	objects: [
		new Robot(RobotType.GOLD_VAULT_GUARD, 5, 5),

		new Robot(RobotType.GOLD_COINS, 1, 1),
		new Robot(RobotType.GOLD_COINS, 2, 1),
		new Robot(RobotType.GOLD_COINS, 3, 1),
		new Robot(RobotType.GOLD_COINS, 1, 2),
		new Robot(RobotType.GOLD_COINS, 2, 2),
		new Robot(RobotType.GOLD_COINS, 1, 3),
		new Robot(RobotType.GOLD_COINS, 5, 1),
		new Robot(RobotType.GOLD_COINS, 7, 1),
		new Robot(RobotType.GOLD_COINS, 8, 1),
		new Robot(RobotType.GOLD_COINS, 9, 1),
		new Robot(RobotType.GOLD_COINS, 9, 2),
		new Robot(RobotType.GOLD_COINS, 8, 2),
		new Robot(RobotType.GOLD_COINS, 6, 3),
	]
}

rooms.battleArena1 = {
	title: "Battle Arena 1",
	description: "",
	tiles: [
		{ frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#212063", bgc: "#161246" } },
		{
			solid: true,
			frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#1c1eaa", bgc: "#37bbf8" }
		},
		{ frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#292875", bgc: "#140e49" } }
	],
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,2,0,2,0,2,0,2,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,2,0,2,0,2,0,2,0,1,
		1,0,0,0,0,0,0,0,0,0,0,
		1,0,2,0,2,0,2,0,2,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,2,0,2,0,2,0,2,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,1,1,1,1,0,1,1,1,1,1
	],
	objects: [
		new Enemy(EnemyType.BLUE_SLIME, 2, 2),
		new Enemy(EnemyType.GREEN_SLIME, 4, 2),
		new Enemy(EnemyType.BLUE_SLIME, 6, 2),
		new Enemy(EnemyType.GREEN_SLIME, 8, 2),

		new Enemy(EnemyType.GREEN_SLIME, 2, 4),
		new Enemy(EnemyType.BLUE_SLIME, 4, 4),
		new Enemy(EnemyType.GREEN_SLIME, 6, 4),
		new Enemy(EnemyType.BLUE_SLIME, 8, 4),

		new Enemy(EnemyType.BLUE_SLIME, 2, 6),
		new Enemy(EnemyType.GREEN_SLIME, 4, 6),
		new Enemy(EnemyType.BLUE_SLIME, 6, 6),
		new Enemy(EnemyType.GREEN_SLIME, 8, 6),

		new Enemy(EnemyType.GREEN_SLIME, 2, 8),
		new Enemy(EnemyType.BLUE_SLIME, 4, 8),
		new Enemy(EnemyType.GREEN_SLIME, 6, 8),
		new Enemy(EnemyType.BLUE_SLIME, 8, 8),

		new Item(ItemType.POTION, 1, 1),
		new Item(ItemType.POTION, 9, 1),
		new Item(ItemType.POTION, 1, 9),
		new Item(ItemType.POTION, 9, 9),

		new Item(ItemType.WOODEN_SWORD, 3, 9),
		new Item(ItemType.IRON_SWORD, 7, 9),
	]
}

rooms.battleArena2 = {
	title: "Battle Arena 2",
	description: "",
	tiles: [
		{ frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#212063", bgc: "#161246" } },
		{
			solid: true,
			frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#1c1eaa", bgc: "#37bbf8" }
		},
		{ frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#292875", bgc: "#140e49" } }
	],
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,2,0,2,0,2,0,2,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,2,0,2,0,2,0,2,0,1,
		0,0,0,0,0,0,0,0,0,0,1,
		1,0,2,0,2,0,2,0,2,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,2,0,2,0,2,0,2,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,1,1,1,1,1,1,1,1,1,1
	],
	objects: [
		new Enemy(EnemyType.GOBLIN, 2, 2),
		new Enemy(EnemyType.BLACK_GOBLIN, 4, 2),
		new Enemy(EnemyType.GOBLIN_GUARD, 6, 2),
		new Enemy(EnemyType.GOBLIN, 8, 2),

		new Item(ItemType.POTION, 1, 1),
		new Item(ItemType.POTION, 9, 1),
		new Item(ItemType.MAX_TONIC, 1, 9),
		new Item(ItemType.MAX_TONIC, 9, 9),

		new Item(ItemType.WOODEN_SWORD, 3, 9),
		new Item(ItemType.IRON_SWORD, 7, 9),
	]
}

// ----------------------------- Room connections: --------------------------------------

rooms.battleArena1.east = rooms.battleArena2;
rooms.battleArena2.west = rooms.battleArena1;

rooms.battleArena1.south = rooms.debugForestWest;
rooms.debugForestWest.north = rooms.battleArena1;

rooms.debugForestWest.east = rooms.debugForestEast;
rooms.debugForestEast.west = rooms.debugForestWest;
