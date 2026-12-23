class Ui {
	outputBox = null;
	inputBox = null;
	inputTd = null;
	areaNameBox = null;
	isSaying = false;
	
	constructor() {
		this.outputBox = document.querySelector("#output");
		this.inputBox = document.querySelector("#input");
		this.inputTd = document.querySelector("#inputTd");
		this.areaNameBox = document.querySelector("#areaNameTd");

		this.inputBox.addEventListener("keydown", (event) => {
			if (event.key === "Enter" && !event.repeat) {
				if (this.inputBox.value.trim() === "") {
					this.focusDisplay();
					return;
				}
				this.println("> " + this.inputBox.value + "\n");
				const command = this.inputBox.value;
				this.inputBox.value = "";
				input.handleCommand(command);
			}
		});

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

	showInputBox = function(show) {
		this.inputTd.style.display = show ? "table-cell" : "none";
	}

	cls = function() {
		this.outputBox.value = "";
	}
	
	print = function(text) {
		this.outputBox.value += text;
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
		this.inputBox.disabled = true;
		try {
			const characters = Array.from(text + "\n" + (lineBreak ? "\n" : ""));
			for (let i = 0; i < characters.length; i++) {
				this.print(characters[i]);
				if (i < characters.length - 1)
					await util.pause(delay);
			}
		} finally {
			this.isSaying = false;
			this.inputBox.disabled = false;
		}
	}
}
