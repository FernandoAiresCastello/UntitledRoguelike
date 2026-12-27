window.addEventListener("load", main);

const display = new Display();
const ui = new Ui();
const util = new Util();
const player = new Player();
const input = new Input();
const battle = new Battle();
const game = new Game();

game.debugMode = true;

function main() {

	if (game.debugMode) {
		player.setWeapon("Debug Sword", [50, 50], false);
		player.setMaxHealthAndRestoreFull(100);
		player.setGold(1000);
		player.addToInventory(new Item(ItemType.ENEMY_REVEAL));
		player.addToInventory(new Item(ItemType.ENEMY_RESPAWN));
	} else {
		player.setWeapon("Bare hands", [0, 1], false);
	}
	
	ui.updateInventory(player.inventory);
	ui.updateStatus(player);
	game.enterRoom("Debug Hub", 0, 0);
	
	requestAnimationFrame(game.drawFrame.bind(game));
}
