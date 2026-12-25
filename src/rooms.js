const rooms = {};

rooms.darkVoid = {
	title: "Void",
	description: "You are in a dark, empty void.",
	tile0: {
		type: TileType.EMPTY,
		frame0: { gfx: "01010101010101ff", fgc: "#0c0c0c", bgc: "#000000" }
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

rooms.whiteVoid = {
	title: "White Void",
	description: "You are in a white, empty void.",
	tile0: {
		type: TileType.EMPTY,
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
	tile0: tiles.forestFloor,
	tile1: tiles.forestTree,
	tile2: tiles.shallowWater,
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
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
		ItemFactory.createItemObject(ItemType.ORB, 6, 2),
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
	tile0: tiles.forestFloor,
	tile1: tiles.forestTree,
	tile2: tiles.shallowWater,
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,2,2,0,0,0,1,
		1,0,0,0,2,2,2,2,0,0,1,
		2,2,2,2,2,2,2,2,2,0,1,
		1,0,0,0,2,2,2,2,0,0,1,
		1,0,0,0,0,2,2,0,0,0,1,
		0,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,1,1,1,1,1,1,1,1,1,1
	],
	objects: [
		RobotFactory.createRobotObject(RobotType.DBG_WARP_1, 1, 1),
		ItemFactory.createItemObject(ItemType.POTION, 2, 6),
		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 4, 6),
	]
}

rooms.debugForestWest.east = rooms.debugForestEast;
rooms.debugForestEast.west = rooms.debugForestWest;
