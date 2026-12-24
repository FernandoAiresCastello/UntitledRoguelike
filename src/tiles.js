const tiles = {
	
	emptyVoid: {
		type: TileType.EMPTY,
		frame0: { gfx: "01010101010101ff", fgc: "#0c0c0c", bgc: "#000000" }
	},
	forestFloor: {
		type: TileType.EMPTY,
		frame0: { gfx: "0008004000040000", fgc: "#380", bgc: "#061" }
	},
	forestTree: {
		type: TileType.SOLID,
		frame0: { gfx: "387cfe7c10101000", fgc: "#380", bgc: "#061" }
	},
	shallowWater: {
		type: TileType.EMPTY,
		frame0: { gfx: "0020020000100000", fgc: "#06d", bgc: "#04c" },
		frame1: { gfx: "0400004000000200", fgc: "#06d", bgc: "#04c" }
	}
};
