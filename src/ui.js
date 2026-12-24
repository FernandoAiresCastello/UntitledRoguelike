class Ui {
	outputBox = null;
	areaNameBox = null;
	inventoryList = null;
	statusHealth = null;
	statusGold = null;
	statusWeapon = null;
	isSaying = false;
	
	constructor() {
		this.setColorTheme("#e0e0e0", "#100840", "#201060");

		this.outputBox = document.querySelector("#output");
		this.areaNameBox = document.querySelector("#areaNameTd");
		this.inventoryList = document.querySelector("#inventoryList");
		this.statusHealth = document.querySelector("#statusHealth");
		this.statusGold = document.querySelector("#statusGold");
		this.statusWeapon = document.querySelector("#statusWeapon");

		document.addEventListener("keydown", (event) => {
			input.handleKeyDown(event);
		});
	}

	focusDisplay = function() {
		document.querySelector("#map").focus();
	}
	
	printAreaName = function(name) {
		this.areaNameBox.textContent = name;
	}

	updateInventory = function(inventory) {
		this.inventoryList.replaceChildren();
		for (const object of inventory) {
			const item = document.createElement("div");
			item.textContent = object.name;
			item.addEventListener("click", () => player.useItem(object));
			this.inventoryList.appendChild(item);
		}
	}

	updateStatus = function(player) {
		this.statusHealth.textContent = `Health: ${player.health}/${player.maxHealth}`;
		this.statusGold.textContent = `Gold: ${player.gold}`;
		this.statusWeapon.textContent = player.weapon.name;
	}

	cls = function() {
		this.outputBox.textContent = "";
	}
	
	print = function(text) {
		this.outputBox.textContent += text;
		this.outputBox.scrollTop = this.outputBox.scrollHeight;
	}
	
	println = function(text) {
		if (text)
			this.print(text + "\n");
		else
			this.print("\n");
	}

	say = async function(text, lineBreak = true, delay = 50) {
		this.isSaying = true;
		try {
			const characters = Array.from("> " + text + "\n" + (lineBreak ? "\n" : ""));
			for (let i = 0; i < characters.length; i++) {
				this.print(characters[i]);
				if (i < characters.length - 1)
					await util.pause(delay);
			}
		} finally {
			this.isSaying = false;
		}
	}

	setColorTheme = function(textColor, backgroundColor, accentColor) {
		const gameUi = document.querySelector("#gameUi");
		gameUi.style.setProperty("--ui-text-color", textColor);
		gameUi.style.setProperty("--ui-background-color", backgroundColor);
		gameUi.style.setProperty("--ui-accent-color", accentColor);
	}
}
