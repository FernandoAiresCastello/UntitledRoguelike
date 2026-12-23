class Ui {
	outputBox = null;
	inputBox = null;
	areaNameBox = null;
	isSaying = false;
	
	constructor() {
		this.outputBox = document.querySelector("#output");
		this.inputBox = document.querySelector("#input");
		this.areaNameBox = document.querySelector("#areaNameTd");
		if (this.inputBox) {
			this.inputBox.focus();
			this.inputBox.addEventListener("keydown", (event) => {
				if (event.key === "Enter" && !event.repeat) {
					this.println("> " + this.inputBox.value);
					this.inputBox.value = "";
				}
			});
		}

		document.addEventListener("keydown", (event) => {
			input.handle(event);
		});
	}
	
	printAreaName = function(name) {
		this.areaNameBox.textContent = name;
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

	say = async function(text) {
		this.isSaying = true;
		try {
			const characters = Array.from("> " + text + "\n\n");
			for (let i = 0; i < characters.length; i++) {
				this.print(characters[i]);
				if (i < characters.length - 1)
					await util.pause(50);
			}
		} finally {
			this.isSaying = false;
		}
	}
}
