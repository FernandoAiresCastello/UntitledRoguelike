class Ui {
	outputBox = null;
	inputBox = null;
	areaNameBox = null;
	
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
			if (!event.repeat)
				input.handle(event);
		});
	}
	
	printAreaName = function(name) {
		this.areaNameBox.textContent = name;
	}
	
	print = function(text) {
		this.outputBox.value += text;
		this.outputBox.scrollTop = this.outputBox.scrollHeight;
	}
	
	println = function(text) {
		this.print(text + "\n");
	}
	
	cls = function() {
		this.outputBox.value = "";
	}
}
