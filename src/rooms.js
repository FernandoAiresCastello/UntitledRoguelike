const rooms = {};

//-----------------------------------------------------------------------------
rooms.debugHub = {
	name: "Debug Hub",
	description: "This place is a hub filled with portals that take you into various debug rooms.",
	exits: {},
	tiles: [
		{
			frame0: { gfx: "01010101010101ff", fgc: "#2D57E9", bgc: "#3152C7" },
			frame1: { gfx: "01010101010101ff", fgc: "#3152C7", bgc: "#2D57E9" },
		},
		{
			frame0: { gfx: "fe82bababa82fe00", fgc: "#2D57E9", bgc: "#3152C7" },
			frame1: { gfx: "fe82bababa82fe00", fgc: "#3152C7", bgc: "#2D57E9" },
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
		1,1,1,1,1,1,1,1,1,1,1
	],
	objects: [
		new Robot(RobotType.WARP, 1, 1, { destRoom: "Debug Forest - West", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 3, 1, { destRoom: "Debug Forest - East", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 5, 1, { destRoom: "Void", destX: 5, destY: 5, instant: true }),
		new Robot(RobotType.WARP, 7, 1, { destRoom: "White Void", destX: 5, destY: 5, instant: true }),
		new Robot(RobotType.WARP, 9, 1, { destRoom: "Wise Old Man's Hut", destX: 5, destY: 10, instant: true }),

		new Robot(RobotType.WARP, 1, 3, { destRoom: "Gold Vault", destX: 5, destY: 10, instant: true }),
		new Robot(RobotType.WARP, 3, 3, { destRoom: "Battle Arena 1", destX: 5, destY: 10, instant: true }),
		new Robot(RobotType.WARP, 5, 3, { destRoom: "Battle Arena 2", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 7, 3, { destRoom: "Strange Island", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 9, 3, { destRoom: "Spider Lair", destX: 5, destY: 10, instant: true }),

		new Robot(RobotType.WARP, 1, 5, { destRoom: "Lost Woods", destX: 5, destY: 5, instant: true }),
		new Robot(RobotType.WARP, 3, 5, { destRoom: "Ox Bel Ha", destX: 5, destY: 5, instant: true }),
		new Robot(RobotType.WARP, 5, 5, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 7, 5, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 9, 5, { destRoom: "", destX: 5, destY: 9, instant: true }),

		new Robot(RobotType.WARP, 1, 7, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 3, 7, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 5, 7, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 7, 7, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 9, 7, { destRoom: "", destX: 5, destY: 9, instant: true }),

		new Robot(RobotType.WARP, 1, 9, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 3, 9, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 5, 9, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 7, 9, { destRoom: "", destX: 5, destY: 9, instant: true }),
		new Robot(RobotType.WARP, 9, 9, { destRoom: "", destX: 5, destY: 9, instant: true }),
	]
}
//-----------------------------------------------------------------------------
rooms.debugForestWest = {
	name: "Debug Forest - West",
	description: "This forest is used for debugging purposes.",
	exits: {
		north: "Battle Arena 1",
		east: "Debug Forest - East"
	},
	tiles: [
		{ frame0: { gfx: "0008004000040000", fgc: "#338800", bgc: "#006611" } },
		{ frame0: { gfx: "3c7eff7e3c181800", fgc: "#338800", bgc: "#006611" }, solid: true },
		{
			frame0: { gfx: "c0380601c0380601", fgc: "#0066dd", bgc: "#0044cc" },
			frame1: { gfx: "0601c0380601c038", fgc: "#0066dd", bgc: "#0044cc" }
		}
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
		new Robot(RobotType.BURIED_GOLD, 2, 2, { amount: 5 }),
		new Robot(RobotType.BURIED_GOLD, 3, 2, { amount: 10 }),
		new Robot(RobotType.SILVER_LOCK, 10, 4),
		new Robot(RobotType.WARP, 1, 1, { destRoom: "Debug Forest - East", destX: 1, destY: 1 }),
		new Robot(RobotType.TEXT, 4, 6, {
			solid: true,
			tile: { frame0: { gfx: "18ff81ffff181818", fgc: "#a35616" } },
			text: 'The sign says: "Welcome to the Debug Forest! In this forest we do lots of debugging activities."'
		})
	]
}
//-----------------------------------------------------------------------------
rooms.debugForestEast = {
	name: "Debug Forest - East",
	description: "This forest is used for debugging purposes.",
	exits: { north: null, east: null, south: null, west: "Debug Forest - West" },
	tiles: [
		{
			frame0: { gfx: "0008004000040000", fgc: "#338800", bgc: "#006611" },
			frame1: null,
			solid: false,
			damage: null
		},
		{
			frame0: { gfx: "3c7eff7e3c181800", fgc: "#338800", bgc: "#006611" },
			frame1: null,
			solid: true,
			damage: null
		},
		{
			frame0: { gfx: "c0380601c0380601", fgc: "#0066dd", bgc: "#0044cc" },
			frame1: { gfx: "0601c0380601c038", fgc: "#0066dd", bgc: "#0044cc" },
			solid: false,
			damage: null
		},
		{
			frame0: { gfx: "2222223333777700", fgc: "#c9c9c9", bgc: "#006611" },
			frame1: null,
			solid: false,
			damage: { msg: "The spikes pierce your body!", amount: 5 }
		},
		{
			frame0: { gfx: "d86c361b366cd800", fgc: "#627516", bgc: "#006611" },
			frame1: null,
			solid: false,
			damage: null,
			oneWay: "east"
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
		0,0,0,0,0,4,0,3,3,0,1,
		1,0,0,0,0,4,0,3,3,0,1,
		1,0,0,0,0,4,0,0,0,0,1,
		1,1,1,1,1,1,1,1,1,1,1
	],
	roomDamage: null,
	objects: [
		new Robot(RobotType.WARP, 1, 1, { destRoom: "Debug Forest - West", destX: 1, destY: 1 })
	]
}
//-----------------------------------------------------------------------------
rooms.lostWoods = {
	name: "Lost Woods",
	exits: { north: "Lost Woods", east: "Lost Woods", south: "Lost Woods", west: "Lost Woods" },
	tiles: [
		{
			frame0: { gfx: "0008004000040000", fgc: "#338800", bgc: "#006611" },
			frame1: null,
			solid: false,
			damage: null
		},
		{
			frame0: { gfx: "3c7eff7e3c181800", fgc: "#338800", bgc: "#006611" },
			frame1: null,
			solid: true,
			damage: null
		},
		{
			frame0: { gfx: "c0380601c0380601", fgc: "#0066dd", bgc: "#0044cc" },
			frame1: { gfx: "0601c0380601c038", fgc: "#0066dd", bgc: "#0044cc" },
			solid: false,
			damage: null
		},
		{
			frame0: { gfx: "0060f060060f0600", fgc: "#936075", bgc: "#006611" },
			frame1: { gfx: "60f060000c1e0c00", fgc: "#936075", bgc: "#006611" },
			solid: false,
			damage: null
		}
	],
	layout: [
		1,1,1,1,1,0,1,1,1,1,1,
		1,1,1,1,3,0,0,1,1,1,1,
		1,1,1,1,3,0,3,1,1,1,1,
		1,1,1,1,0,0,0,1,1,1,1,
		1,3,3,3,0,0,0,0,0,0,1,
		0,0,0,0,0,0,0,0,0,0,0,
		1,0,0,0,0,0,0,0,3,3,1,
		1,1,1,1,3,0,0,1,1,1,1,
		1,1,1,1,3,0,3,1,1,1,1,
		1,1,1,1,0,0,3,1,1,1,1,
		1,1,1,1,1,0,1,1,1,1,1
	],
	roomDamage: null,
	objects: [
	]
}
//-----------------------------------------------------------------------------
rooms.darkVoid = {
	name: "Void",
	description: "You are in a dark, empty void.",
	exits: {},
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
	roomDamage: { msg: "The darkness consumes your soul...", amount: 1, steps: 3, type: "health" },
	objects: [
	]
}
//-----------------------------------------------------------------------------
rooms.whiteVoid = {
	name: "White Void",
	description: "You are in a white, empty void.",
	exits: {},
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
//-----------------------------------------------------------------------------
rooms.wiseOldManHut = {
	name: "Wise Old Man's Hut",
	exits: {},
	tiles: [
		{
			frame0: { gfx: "0000000000000000", fgc: "#FFFFFF", bgc: "#0084ff" },
		},
		{
			frame0: { gfx: "fc86b5b484fc4221", fgc: "#FF9900", bgc: "#A7811A" }, solid: true,
		},
		{
			frame0: { gfx: "fc84fc009f909f00", fgc: "#A02A2A", bgc: "#7C2121" },
		}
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
//-----------------------------------------------------------------------------
rooms.goldVault = {
	name: "Gold Vault",
	exits: {},
	tiles: [
		{ frame0: { gfx: "fefffefffefffeab", fgc: "#b32cac", bgc: "#ba1bcf" } },
		{ frame0: { gfx: "fffec0dcdcdcc080", fgc: "#fbff00", bgc: "#9c9e0d" }, solid: true }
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
		new Robot(RobotType.TEXT, 5, 5, {
			solid: true,
			tile: { frame0: { gfx: "7effdbffffc3e77e", fgc: "#ffffff" } },
			text: "I've been ransacked! My vault was once full of riches in gold and diamonds! Now there's only a few coins in the back... Oh well, you can have them. I'm an old man I have no need for treasures."
		}),
		new Robot(RobotType.GOLD_COINS, 1, 1, { amount: 5 }),
		new Robot(RobotType.GOLD_COINS, 2, 1, { amount: 10 }),
		new Robot(RobotType.GOLD_COINS, 3, 1, { amount: 5 }),
		new Robot(RobotType.GOLD_COINS, 1, 2, { amount: 10 }),
		new Robot(RobotType.GOLD_COINS, 2, 2, { amount: 2 }),
		new Robot(RobotType.GOLD_COINS, 1, 3, { amount: 5 }),
		new Robot(RobotType.GOLD_COINS, 5, 1, { amount: 10 }),
		new Robot(RobotType.GOLD_COINS, 7, 1, { amount: 2 }),
		new Robot(RobotType.GOLD_COINS, 8, 1, { amount: 5 }),
		new Robot(RobotType.GOLD_COINS, 9, 1, { amount: 10 }),
		new Robot(RobotType.GOLD_COINS, 9, 2, { amount: 2 }),
		new Robot(RobotType.GOLD_COINS, 8, 2, { amount: 2 }),
		new Robot(RobotType.GOLD_COINS, 6, 3, { amount: 2 }),
	]
}
//-----------------------------------------------------------------------------
rooms.battleArena1 = {
	name: "Battle Arena 1",
	description: "Test your might in this enemy-filled arena.",
	exits: {
		east: "Battle Arena 2",
		south: "Debug Forest - West"
	},
	tiles: [
		{ frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#212063", bgc: "#161246" } },
		{ frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#1c1eaa", bgc: "#37bbf8" }, solid: true },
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
//-----------------------------------------------------------------------------
rooms.battleArena2 = {
	name: "Battle Arena 2",
	description: "Test your might in this enemy-filled arena.",
	exits: {
		west: "Battle Arena 1"
	},
	tiles: [
		{ frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#212063", bgc: "#161246" } },
		{ frame0: { gfx: "ff81bdbdbdbd81ff", fgc: "#1c1eaa", bgc: "#37bbf8" }, solid: true },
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
//-----------------------------------------------------------------------------
rooms.strangeIsland = {
	name: "Strange Island",
	description: null,
	exits: { north: null, east: null, south: null, west: null },
	tiles: [
		{
			frame0: { gfx: "1c7482838141311f", fgc: "#0324C6", bgc: "#1F3393" },
			frame1: { gfx: "70d10a0e0605c47c", fgc: "#0324C6", bgc: "#1F3393" },
			solid: false,
			damage: null
		},
		{
			frame0: { gfx: "c1472c38303ec381", fgc: "#5B1753", bgc: "#471641" },
			frame1: null,
			solid: false,
			damage: null
		}
	],
	layout: [
		0,0,0,0,0,0,0,0,0,0,0,
		0,0,0,0,0,1,1,1,1,0,0,
		0,0,0,0,1,1,1,1,1,1,0,
		0,0,0,1,1,1,1,1,1,1,0,
		0,0,1,1,1,1,1,1,1,1,0,
		0,0,1,1,1,1,1,1,1,0,0,
		0,1,1,1,1,1,1,1,1,0,0,
		0,1,1,1,1,1,0,0,0,0,0,
		0,1,1,1,1,0,0,0,0,0,0,
		0,0,1,1,1,0,0,0,0,0,0,
		0,0,0,0,0,0,0,0,0,0,0
	],
	roomDamage: null,
	objects: []
}
//-----------------------------------------------------------------------------
rooms.spiderLair = {
	name: "Spider Lair",
	description: null,
	exits: { north: null, east: null, south: null, west: null },
	tiles: [
		{
			frame0: { gfx: "0000080000200400", fgc: "#3D2016", bgc: "#522413" },
			frame1: null,
			solid: false,
			damage: null
		},
		{
			frame0: { gfx: "00aad4aad4aad4fe", fgc: "#511C09", bgc: "#30170D" },
			frame1: null,
			solid: true,
			damage: null
		},
		{
			frame0: { gfx: "a55aa55a5aa55aa5", fgc: "#5D5D5D", bgc: "#522413" },
			frame1: null,
			solid: false,
			damage: { msg: "You get tangled in the thick spider web!", amount: 1 }
		},
		{
			frame0: { gfx: "93f26e336ac4cf79", fgc: "#3E1B0C", bgc: "#522413" },
			frame1: null,
			solid: false,
			damage: null,
			transformOnLeave: {
				frame0: { gfx: "2222223333777700", fgc: "#646464", bgc: "#472215" },
				frame1: null,
				solid: false,
				damage: { msg: "The spikes pierce your body!", amount: 5 }
			}
		}
	],
	layout: [
		1,1,1,1,1,1,1,1,1,1,1,
		1,2,3,3,3,0,0,0,0,2,1,
		1,0,1,1,1,0,1,1,1,0,1,
		1,0,1,2,0,0,0,2,1,0,1,
		1,1,1,0,1,0,1,0,1,0,1,
		1,3,3,0,1,0,1,0,0,0,1,
		1,3,1,0,1,1,1,0,1,3,1,
		1,3,1,2,0,0,0,2,1,3,1,
		1,0,1,1,1,1,1,1,1,0,1,
		1,2,0,0,0,0,0,0,0,2,1,
		1,1,1,1,1,0,1,1,1,1,1
	],
	roomDamage: null,
	objects: [
		new Enemy(EnemyType.GIANT_SPIDER, 1, 1),
		new Enemy(EnemyType.GIANT_SPIDER, 9, 1),
		new Enemy(EnemyType.GIANT_SPIDER, 5, 2),
		new Enemy(EnemyType.GIANT_SPIDER_QUEEN, 5, 4),
		new Enemy(EnemyType.GIANT_SPIDER, 5, 7),
		new Enemy(EnemyType.GIANT_SPIDER, 1, 5),
		new Enemy(EnemyType.GIANT_SPIDER, 3, 5),
		new Enemy(EnemyType.GIANT_SPIDER, 7, 5),
		new Enemy(EnemyType.GIANT_SPIDER, 9, 5),
		new Enemy(EnemyType.GIANT_SPIDER, 2, 9),
		new Enemy(EnemyType.GIANT_SPIDER, 8, 9),
		new Robot(RobotType.TREASURE_CHEST, 5, 5, { item: new Item(ItemType.POTION) })
	]
}
//-----------------------------------------------------------------------------
rooms.oxBelHa = {
	name: "Ox Bel Ha",
	description: "You swim deep under the sparkling blue waters.",
	exits: { north: null, east: null, south: null, west: null },
	tiles: [
		{
			frame0: { gfx: "0018184200060620", fgc: "#66C4DA", bgc: "#39ABCF" },
			frame1: { gfx: "0060680002003030", fgc: "#66C4DA", bgc: "#39ABCF" },
			solid: false,
			damage: null
		},
		{
			frame0: { gfx: "0004486c26624624", fgc: "#36E193", bgc: "#39ABCF" },
			frame1: { gfx: "0020123664466224", fgc: "#36E193", bgc: "#39ABCF" },
			solid: true,
			damage: null
		},
		{
			frame0: { gfx: "c0380601c0380601", fgc: "#3DC6F2", bgc: "#39ABCF" },
			frame1: { gfx: "01c0380601c03806", fgc: "#3DC6F2", bgc: "#39ABCF" },
			solid: false,
			damage: null
		}
	],
	layout: [
		1,1,1,1,1,0,1,1,1,1,1,
		1,0,2,2,2,2,2,2,2,0,1,
		1,2,1,1,1,1,1,1,1,1,1,
		1,2,1,2,2,2,2,2,2,0,1,
		2,2,1,2,1,1,1,1,1,2,2,
		1,2,2,2,1,0,2,2,1,2,1,
		1,2,1,2,1,1,1,2,1,2,1,
		1,2,1,0,2,2,1,2,1,2,1,
		1,2,1,1,1,1,1,2,1,2,1,
		1,0,2,2,2,2,2,2,2,0,1,
		1,1,1,1,1,1,1,1,1,1,1
	],
	roomDamage: { amount: 3, steps: 5, type: "oxygen" },
	objects: [
	]
}
//-----------------------------------------------------------------------------
