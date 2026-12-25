const rooms = {};

rooms.template = {
	title: "",
	description: "",
	tile0: {
		frame0: { gfx: "0000000000000000", fgc: "#ffffff", bgc: "#000000" }
	},
	tile1: {
		solid: true,
		frame0: { gfx: "ffffffffffffffff", fgc: "#ffffff", bgc: "#000000" }
	},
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

rooms.debugForestWest = {
	title: "Debug Forest - West",
	description: "This forest is used for debugging purposes.",
	tile0: commonTiles.forestFloor,
	tile1: commonTiles.forestTree,
	tile2: commonTiles.shallowWater,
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
		ItemFactory.createItemObject(ItemType.LIGHT_ORB, 6, 2),
		ItemFactory.createItemObject(ItemType.SHOVEL, 8, 2),
		ItemFactory.createItemObject(ItemType.WOODEN_SWORD, 4, 2),
		EnemyFactory.createEnemyObject(EnemyType.BLUE_SLIME, 7, 6),
		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 9, 6),
		RobotFactory.createRobotObject(RobotType.DBG_WELCOME_SIGN, 4, 6),
		RobotFactory.createRobotObject(RobotType.DBG_BURIED_GOLD, 2, 2),
		RobotFactory.createRobotObject(RobotType.SILVER_LOCK, 10, 4),
	]
}

rooms.debugForestEast = {
	title: "Debug Forest - East",
	description: "This forest is used for debugging purposes.",
	tile0: commonTiles.forestFloor,
	tile1: commonTiles.forestTree,
	tile2: commonTiles.shallowWater,
	tile3: {
		frame0: { gfx: "10101038387c7c00", fgc: "#c9c9c9", bgc: "#061" },
		damage: { msg: "The spikes pierce your body!", amount: 5 }
	},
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
		RobotFactory.createRobotObject(RobotType.DBG_WARP_1, 1, 1),
		ItemFactory.createItemObject(ItemType.POTION, 2, 6)
	]
}

rooms.darkVoid = {
	title: "Void",
	description: "You are in a dark, empty void.",
	tile0: {
		frame0: { gfx: "01010101010101ff", fgc: "#000000", bgc: "#000000" }
	},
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
	tile0: {
		frame0: { gfx: "ffffffffffffffff", fgc: "#ffffff", bgc: "#000000" }
	},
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

rooms.infoDumpHut = {
	title: "Wise Old Man's Hut",
	tile0: {
		frame0: { gfx: "0000000000000000", fgc: "#ffffff", bgc: "#da8609" }
	},
	tile1: {
		solid: true,
		frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#ff9900", bgc: "#a7811a" }
	},
	tile2: {
		frame0: { gfx: "8844221188442211", fgc: "#a02a2a", bgc: "#7c2121" }
	},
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
		RobotFactory.createRobotObject(RobotType.INFO_DUMP, 5, 5)
	]
}

rooms.goldVault = {
	title: "Gold Vault",
	tile0: {
		frame0: { gfx: "fefffefffefffeab", fgc: "#b32cac", bgc: "#ba1bcf" }
	},
	tile1: {
		solid: true,
		frame0: { gfx: "fffec0dcdcdcc080", fgc: "#fbff00", bgc: "#9c9e0d" }
	},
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
		RobotFactory.createRobotObject(RobotType.GOLD_VAULT_GUARD, 5, 5),

		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 1, 1),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 2, 1),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 3, 1),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 1, 2),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 2, 2),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 1, 3),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 5, 1),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 7, 1),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 8, 1),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 9, 1),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 9, 2),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 8, 2),
		RobotFactory.createRobotObject(RobotType.GOLD_COINS, 6, 3),
	]
}

rooms.spiralLabyrinth = {
	title: "Spiral Labyrinth",
	tile0: {
		frame0: { gfx: "ff80ff08ff80ff08", fgc: "#421414", bgc: "#300000" }
	},
	tile1: {
		solid: true,
		frame0: { gfx: "ff81bdb585fd00ff", fgc: "#b12c2c", bgc: "#ced11f" }
	},
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,1,1,1,1,1,1,1,0,1,
		1,0,1,0,0,0,0,0,1,0,1,
		1,0,1,0,1,1,1,0,1,0,1,
		1,0,1,0,0,0,1,0,1,0,1,
		1,0,1,1,1,1,1,0,1,0,1,
		1,0,0,0,0,0,0,0,1,0,1,
		1,1,1,1,1,1,1,1,1,0,1,
		0,0,0,0,0,0,0,0,0,0,1,
		1,1,1,1,1,1,1,1,1,1,1
	],
	objects: [
	]
}

rooms.battleArena1 = {
	title: "Battle Arena 1",
	description: "",
	tile0: {
		frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#212063", bgc: "#161246" }
	},
	tile2: {
		frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#292875", bgc: "#140e49" }
	},
	tile1: {
		solid: true,
		frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#1c1eaa", bgc: "#37bbf8" }
	},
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
		EnemyFactory.createEnemyObject(EnemyType.BLUE_SLIME, 2, 2),
		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 4, 2),
		EnemyFactory.createEnemyObject(EnemyType.BLUE_SLIME, 6, 2),
		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 8, 2),

		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 2, 4),
		EnemyFactory.createEnemyObject(EnemyType.BLUE_SLIME, 4, 4),
		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 6, 4),
		EnemyFactory.createEnemyObject(EnemyType.BLUE_SLIME, 8, 4),

		EnemyFactory.createEnemyObject(EnemyType.BLUE_SLIME, 2, 6),
		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 4, 6),
		EnemyFactory.createEnemyObject(EnemyType.BLUE_SLIME, 6, 6),
		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 8, 6),

		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 2, 8),
		EnemyFactory.createEnemyObject(EnemyType.BLUE_SLIME, 4, 8),
		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 6, 8),
		EnemyFactory.createEnemyObject(EnemyType.BLUE_SLIME, 8, 8),

		ItemFactory.createItemObject(ItemType.POTION, 1, 1),
		ItemFactory.createItemObject(ItemType.POTION, 9, 1),
		ItemFactory.createItemObject(ItemType.POTION, 1, 9),
		ItemFactory.createItemObject(ItemType.POTION, 9, 9),

		ItemFactory.createItemObject(ItemType.WOODEN_SWORD, 3, 9),
		ItemFactory.createItemObject(ItemType.IRON_SWORD, 7, 9),
	]
}

rooms.battleArena2 = {
	title: "Battle Arena 2",
	description: "",
	tile0: {
		frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#212063", bgc: "#161246" }
	},
	tile2: {
		frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#292875", bgc: "#140e49" }
	},
	tile1: {
		solid: true,
		frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#1c1eaa", bgc: "#37bbf8" }
	},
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
		EnemyFactory.createEnemyObject(EnemyType.GOBLIN, 2, 2),
		EnemyFactory.createEnemyObject(EnemyType.BLACK_GOBLIN, 4, 2),
		EnemyFactory.createEnemyObject(EnemyType.GOBLIN_GUARD, 6, 2),
		EnemyFactory.createEnemyObject(EnemyType.GOBLIN, 8, 2),

		ItemFactory.createItemObject(ItemType.POTION, 1, 1),
		ItemFactory.createItemObject(ItemType.POTION, 9, 1),
		ItemFactory.createItemObject(ItemType.MAX_TONIC, 1, 9),
		ItemFactory.createItemObject(ItemType.MAX_TONIC, 9, 9),

		ItemFactory.createItemObject(ItemType.WOODEN_SWORD, 3, 9),
		ItemFactory.createItemObject(ItemType.IRON_SWORD, 7, 9),
	]
}

// ----------------------------- Room connections: --------------------------------------

rooms.battleArena1.east = rooms.battleArena2;
rooms.battleArena2.west = rooms.battleArena1;

rooms.battleArena1.south = rooms.debugForestWest;
rooms.debugForestWest.north = rooms.battleArena1;

rooms.debugForestWest.east = rooms.debugForestEast;
rooms.debugForestEast.west = rooms.debugForestWest;
