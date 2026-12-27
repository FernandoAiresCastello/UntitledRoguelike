export class Room {
	declare name: string; // Unique display name used by exits and warp destinations.
	declare description: string; // Optional text shown when entering the room; an empty string is allowed.
	declare exits: RoomExits; // Directional room-name links; use an empty object for no exits.
	declare tiles: RoomTile[]; // Tile definitions referenced by indexes in layout.
	declare layout: number[]; // Row-major 11-by-11 grid of tile indexes; exactly 121 entries.
	declare objects: RoomObject[]; // Optional game objects; their internal structure is not modeled here.
	declare roomDamage: RoomDamage; // Optional periodic damage applied according to the player's steps.
	declare visited: boolean; // Runtime flag set to true when the player enters this room.
}

export class RoomExits {
	declare north: string; // Optional destination room name when exiting north.
	declare east: string; // Optional destination room name when exiting east.
	declare south: string; // Optional destination room name when exiting south.
	declare west: string; // Optional destination room name when exiting west.
}

export class RoomTile {
	declare frame0: TileFrame; // Required default tile appearance.
	declare frame1: TileFrame; // Optional alternate appearance used for animation.
	declare solid: boolean; // Optional collision flag; true blocks player movement.
	declare damage: TileDamage; // Optional damage dealt when this tile is triggered.
	declare oneWay: "north" | "south" | "east" | "west"; // Optional allowed direction of entry.
}

export class TileFrame {
	declare gfx: string; // Required 16-character hexadecimal bitmap.
	declare fgc: string; // Required CSS foreground color.
	declare bgc: string; // Optional CSS background color.
}

export class TileDamage {
	declare msg: string; // Required message displayed when the tile damages the player.
	declare amount: number; // Required amount of damage dealt.
}

export class RoomDamage {
	declare msg: string; // Required message displayed when periodic room damage occurs.
	declare amount: number; // Required amount of damage dealt.
	declare steps: number; // Required positive integer interval measured in player steps.
	declare type: "health" | "oxygen"; // Required resource affected by periodic room damage.
}

export class RoomObject {
	[propertyName: string]: unknown; // Placeholder; object contents are intentionally unspecified.
}
