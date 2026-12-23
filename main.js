window.addEventListener("load", main);

const display = new Display();
const ui = new Ui();
const util = new Util();
const player = new Player();
const input = new Input();

function main() {
	player.moveTo(5, 7);

	enterRoom(testRoom);
	requestAnimationFrame(drawFrame);
}

function enterRoom(room) {
	player.currentRoom = room;
	ui.printAreaName(room.title);
	ui.cls();
	ui.println(room.description);
	ui.println();
}

function drawFrame() {
	display.cls("#000000");
	display.drawRoom(player.currentRoom);
	player.draw();
	requestAnimationFrame(drawFrame);
}
