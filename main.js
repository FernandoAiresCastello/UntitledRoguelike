window.addEventListener("load", main);

const display = new Display();
const ui = new Ui();
const util = new Util();

async function main() {
	display.drawRoom(testRoom);
}
