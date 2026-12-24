const rooms = {};

rooms.emptyVoid = {
	title: "Void",
	description: "You are in an empty void.",
	tile0: ["01010101010101ff", "#0c0c0c", "#000000"],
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
	tile0: ["0008004000040000", "#380", "#061"],
	tile1: ["387cfe7c10101000", "#380", "#061", TileType.SOLID],
	tile2: ["3844830038448300", "#06d", "#04c"],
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
	tile0: ["0008004000040000", "#380", "#061"],
	tile1: ["387cfe7c10101000", "#380", "#061", TileType.SOLID],
	tile2: ["3844830038448300", "#06d", "#04c"],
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
