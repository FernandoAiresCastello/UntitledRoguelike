class Ui {

	outputBox = null;
	areaNameBox = null;
	inventoryList = null;
	statusHealth = null;
	statusOxygen = null;
	statusGold = null;
	statusWeapon = null;
	statusStatus = null;
	isSaying = false;
	defaultSayDelay = 30;

	messageColors = {
		white: "#e0e0e0",
	    gray: "#808080",
	    red: "#ff5050",
	    yellow: "#ffff50",
		green: "#50ff50",
		cyan: "#50ffff"
	};
	
	constructor() {
		this.setColorTheme("#e0e0e0", "#100840", "#201060");

		this.outputBox = document.querySelector("#output");
		this.areaNameBox = document.querySelector("#areaNameTd");
		this.inventoryList = document.querySelector("#inventoryList");
		this.statusHealth = document.querySelector("#statusHealth");
		this.statusOxygen = document.querySelector("#statusOxygen");
		this.statusGold = document.querySelector("#statusGold");
		this.statusWeapon = document.querySelector("#statusWeapon");
		this.statusStatus = document.querySelector("#statusStatus");

		document.addEventListener("keydown", (event) => {
			input.handleKeyDown(event);
		});
	}

	focusDisplay() {
		document.querySelector("#map").focus();
	}
	
	printAreaName(name) {
		this.areaNameBox.textContent = name;
	}

	updateInventory(inventory) {
		this.inventoryList.replaceChildren();
		for (const object of inventory) {
			const item = document.createElement("div");
			item.textContent = object.name;
			item.addEventListener("click", () => player.useItem(object));
			this.inventoryList.appendChild(item);
		}
	}

	updateStatus(player) {
		this.statusHealth.textContent = `Health: ${player.health}/${player.maxHealth}`;
		this.statusOxygen.textContent = `Oxygen: ${player.oxygen}/${player.maxOxygen}`;
		this.statusGold.textContent = `Gold: ${player.gold}`;
		this.statusWeapon.textContent = `Weapon: ${player.weapon.name}`;
		this.statusStatus.textContent = `Status: ${player.status}`;
	}

	cls() {
		this.outputBox.textContent = "";
	}
	
	print(text) {
		this.outputBox.appendChild(document.createTextNode(text));
		this.outputBox.scrollTop = this.outputBox.scrollHeight;
	}
	
	println(text) {
		if (text)
			this.print(text + "\n");
		else
			this.print("\n");
	}

	async say(text, delay = this.defaultSayDelay) {
		this.isSaying = true;
		try {
			const characters = Array.from("> " + text + "\n\n");
			for (let i = 0; i < characters.length; i++) {
				this.print(characters[i]);
				if (i < characters.length - 1)
					await util.pause(delay);
			}
		} finally {
			this.isSaying = false;
		}
	}

	async sayColor(text, color, delay = this.defaultSayDelay) {
		this.isSaying = true;
		try {
			const message = document.createElement("span");
			message.style.color = color;
			this.outputBox.appendChild(message);

			const characters = Array.from("> " + text + "\n\n");
			for (let i = 0; i < characters.length; i++) {
				message.appendChild(document.createTextNode(characters[i]));
				this.outputBox.scrollTop = this.outputBox.scrollHeight;
				if (i < characters.length - 1)
					await util.pause(delay);
			}
		} finally {
			this.isSaying = false;
		}
	}

	setColorTheme(textColor, backgroundColor, accentColor) {
		const gameUi = document.querySelector("#gameUi");
		gameUi.style.setProperty("--ui-text-color", textColor);
		gameUi.style.setProperty("--ui-background-color", backgroundColor);
		gameUi.style.setProperty("--ui-accent-color", accentColor);
	}
}
