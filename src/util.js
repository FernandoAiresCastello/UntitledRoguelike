class Util {
	activePauses = 0;

	get isPaused() {
		return this.activePauses > 0;
	}
	
	pause = async function(ms) {
		this.activePauses++;
		try {
			await new Promise(resolve => setTimeout(resolve, ms));
		} finally {
			this.activePauses--;
		}
	}

	randomRange = function(min, max) {
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}

	randomValueUpToPercentage = function(value, percentage) {
		const max = Math.floor(value * percentage / 100);
		return max >= 1 ? this.randomRange(1, max) : 0;
	}

	hexToBin = function(hex) {
		return hex.match(/.{2}/g)
			.map(pair => parseInt(pair, 16).toString(2).padStart(8, "0"))
			.join("");
	}
}
