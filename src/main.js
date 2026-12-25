window.addEventListener("load", main);

const display = new Display();
const ui = new Ui();
const util = new Util();
const player = new Player();
const input = new Input();
const battle = new Battle();
const game = new Game();

function main() {
	player.setWeapon("Bare hands", [0, 1], false);

	ui.updateInventory(player.inventory);
	ui.updateStatus(player);

	//game.enterRoom(rooms.emptyVoid, 5, 5);
	//game.enterRoom(rooms.debugWhiteVoid, 5, 5);
	game.enterRoom(rooms.debugForestWest, 5, 7);

	requestAnimationFrame(game.drawFrame.bind(game));
}
