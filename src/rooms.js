const rooms = {};

rooms.emptyVoid = {
	title: "Void",
	description: "You are in an empty void.",
	tile0: {
		gfx: "01010101010101ff",
		fgc: "#0c0c0c",
		bgc: "#000000",
		type: TileType.EMPTY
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
	tile0: {
		gfx: "0008004000040000",
		fgc: "#380",
		bgc: "#061",
		type: TileType.EMPTY
	},
	tile1: {
		gfx: "387cfe7c10101000",
		fgc: "#380",
		bgc: "#061",
		type: TileType.SOLID
	},
	tile2: {
		gfx: "3844830038448300",
		fgc: "#06d",
		bgc: "#04c",
		type: TileType.EMPTY
	},
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		2,2,2,2,2,2,2,2,2,2,2,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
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
		RobotFactory.createRobotObject(RobotType.WELCOME_SIGN, 4, 6),
		RobotFactory.createRobotObject(RobotType.BURIED_GOLD, 2, 2),
		RobotFactory.createRobotObject(RobotType.LOCK, 10, 4),
	]
}

rooms.debugForestEast = {
	title: "Debug Forest - East",
	description: "This forest is used for debugging purposes.",
	tile0: {
		gfx: "0008004000040000",
		fgc: "#380",
		bgc: "#061",
		type: TileType.EMPTY
	},
	tile1: {
		gfx: "387cfe7c10101000",
		fgc: "#380",
		bgc: "#061",
		type: TileType.SOLID
	},
	tile2: {
		gfx: "3844830038448300",
		fgc: "#06d",
		bgc: "#04c",
		type: TileType.EMPTY
	},
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,2,2,0,0,0,1,
		1,0,0,0,2,2,2,2,0,0,1,
		2,2,2,2,2,2,2,2,2,0,1,
		1,0,0,0,2,2,2,2,0,0,1,
		1,0,0,0,0,2,2,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,0,0,0,0,0,0,0,0,0,1,
		1,1,1,1,1,1,1,1,1,1,1
	],
	objects: [
		RobotFactory.createRobotObject(RobotType.WARP_1, 1, 1),
		ItemFactory.createItemObject(ItemType.POTION, 2, 6),
		EnemyFactory.createEnemyObject(EnemyType.GREEN_SLIME, 4, 6),
	]
}

rooms.debugForestWest.east = rooms.debugForestEast;
rooms.debugForestEast.west = rooms.debugForestWest;
