let testRoom = {
	title: "Tutorial Forest - West",
	description: "Nothing here yet.",
	tile0: ["0008004000040000", "#380", "#061"],
	tile1: ["387cfe7c10101000", "#380", "#061", "solid"],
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
			type: "item",
			name: "Magic Orb",
			x: 6, y: 2,
			tile: ["3874fafafa743800", "#fff"],
			description: "A glowing orb pulsates with a soft light.",
		},
		{
			type: "item",
			name: "Another Magic Orb",
			x: 8, y: 2,
			tile: ["3874fafafa743800", "#fff"],
			description: "Another glowing orb pulsates with a soft light.",
		}
	]
}

let testRoom2 = {
	title: "Tutorial Forest - East",
	description: "Nothing here yet.",
	tile0: ["0008004000040000", "#380", "#061"],
	tile1: ["387cfe7c10101000", "#380", "#061", "solid"],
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
