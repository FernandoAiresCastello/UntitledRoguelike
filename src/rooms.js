let testRoom = {
	title: "Tutorial Forest - West",
	description: "Nothing here yet.",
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
		1,1,1,1,1,1,1,1,1,1,1
	],
	objects: [
		{
			type: ObjectType.ITEM,
			name: "Magic Orb 1",
			x: 6, y: 2,
			tile: ["3874fafafa743800", "#fff"],
			description: "A glowing orb pulsates with a soft light.",
		},
		{
			type: ObjectType.ITEM,
			name: "Magic Orb 2",
			x: 8, y: 2,
			tile: ["3874fafafa743800", "#fff"],
			description: "Another glowing orb pulsates with a soft light.",
		},
		{
			type: ObjectType.SCRIPT,
			solid: true,
			x: 3, y: 6,
			tile: ["18ff81ffff181818", "#a35616"],
			onPlayerTouch: function() {
				ui.say("The sign says: \"Welcome to the Tutorial Forest!\"");
			}
		},
		{
			type: ObjectType.SCRIPT,
			x: 2, y: 2,
			tile: ["0008004000040000", "#a35616"],
			onPlayerTouch: function() {
				ui.say("The dirt seems unusually soft in this spot.");
			},
			onPlayerAction: function() {
				ui.say("You could dig here if you had a shovel.");
			}
		},
		createEnemyObject(EnemyType.BLUE_SLIME, 7, 6),
		createEnemyObject(EnemyType.GREEN_SLIME, 9, 6),
	]
}

let testRoom2 = {
	title: "Tutorial Forest - East",
	description: "Nothing here yet.",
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
		1,1,1,1,1,1,1,1,1,1,1
	],
}

testRoom.east = testRoom2;
testRoom2.west = testRoom;
