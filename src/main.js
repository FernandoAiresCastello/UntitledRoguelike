window.addEventListener("load", main);

const display = new Display();
const ui = new Ui();
const util = new Util();
const player = new Player();
const input = new Input();
const battle = new Battle();

let roomTransition = null;

const roomFadeDuration = 400;

function main() {
	player.setWeapon("Bare hands", [0, 1], false);

	ui.updateInventory(player.inventory);
	ui.updateStatus(player);

	//enterRoom(rooms.emptyVoid, 5, 4);
	enterRoom(rooms.debugForestWest, 5, 7);

	requestAnimationFrame(drawFrame);
}

function enterRoom(room, x = null, y = null) {
	if (x !== null && y !== null) {
		player.moveTo(x, y);
	}
	if (!player.respawnPoint.room) {
		player.respawnPoint.room = room;
		player.respawnPoint.x = player.x;
		player.respawnPoint.y = player.y;
	}

	player.currentRoom = room;
	ui.printAreaName(room.title);
	ui.cls();
	ui.println(room.description);
	ui.println();
}

function transitionToRoom(room, x, y) {
	if (roomTransition)
		return Promise.resolve(false);

	return new Promise(resolve => {
		roomTransition = {
			room: room,
			x: x,
			y: y,
			phase: "out",
			startTime: performance.now(),
			resolve: resolve
		};
	});
}

function drawFrame(timestamp) {
	display.cls("#000000");
	display.drawRoom(player.currentRoom, timestamp);
	player.draw();

	if (roomTransition) {
		const progress = Math.min((timestamp - roomTransition.startTime) / roomFadeDuration, 1);
		let opacity;

		if (roomTransition.phase === "out") {
			opacity = progress;
			if (progress >= 1) {
				enterRoom(roomTransition.room);
				player.moveTo(roomTransition.x, roomTransition.y);
				roomTransition.phase = "in";
				roomTransition.startTime = timestamp;
			}
		} else {
			opacity = 1 - progress;
			if (progress >= 1) {
				const resolveTransition = roomTransition.resolve;
				roomTransition = null;
				resolveTransition(true);
			}
		}

		display.fadeToBlack(opacity);
	}

	requestAnimationFrame(drawFrame);
}

function removeObjectFromRoom(room, object) {
	const objects = room?.objects;
	if (!Array.isArray(objects))
		return false;

	const objectIndex = objects.indexOf(object);
	if (objectIndex === -1)
		return false;

	objects.splice(objectIndex, 1);
	return true;
}

function enemyDropItem(enemy, itemType) {
	const room = player.currentRoom;
	if (!Array.isArray(room?.objects) || !enemy)
		return false;

	const item = ItemFactory.createItemObject(itemType, enemy.x, enemy.y);
	room.objects.push(item);
	ui.say(`${enemy.name} dropped an item!`);
	return true;
}
