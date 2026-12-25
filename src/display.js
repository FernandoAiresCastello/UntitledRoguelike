class Display {
	ctx = null;
	canvas = null;
	pixelW = 6;
	pixelH = 4;
	tileW = 8;
	tileH = 8;
	tileSize = this.tileW * this.tileH;
	cols = 11;
	rows = 11;
	animationDelay = 400;
	
	constructor() {
		this.canvas = document.querySelector("#map");
		this.ctx = this.canvas.getContext("2d");
		this.canvas.width = this.cols * this.tileW * this.pixelW;
		this.canvas.height = this.rows * this.tileH * this.pixelH;
	}

	cls(color) {
		this.ctx.fillStyle = color;
		this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
	}

	fadeToBlack(opacity) {
		this.ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`;
		this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
	}

	drawIrisMask(visibleProgress) {
		const progress = Math.max(0, Math.min(visibleProgress, 1));
		const visibleWidth = Math.round(this.canvas.width * progress);
		const visibleHeight = Math.round(this.canvas.height * progress);
		const x = Math.floor((this.canvas.width - visibleWidth) / 2);
		const y = Math.floor((this.canvas.height - visibleHeight) / 2);
		const right = x + visibleWidth;
		const bottom = y + visibleHeight;

		this.ctx.fillStyle = "#000000";
		this.ctx.fillRect(0, 0, this.canvas.width, y);
		this.ctx.fillRect(0, bottom, this.canvas.width, this.canvas.height - bottom);
		this.ctx.fillRect(0, y, x, visibleHeight);
		this.ctx.fillRect(right, y, this.canvas.width - right, visibleHeight);
	}

	pset(x, y, color) {
		if (!color)
			return;
		this.ctx.fillStyle = color;
		this.ctx.fillRect(x * this.pixelW, y * this.pixelH, this.pixelW, this.pixelH);
	}
	
	drawTile(pixels, x, y, color1, color0) {
		pixels = util.hexToBin(pixels);
        x *= this.tileW;
        y *= this.tileH;
        let px = x;
        let py = y;
        for (let i = 0; i < this.tileSize; i++) {
            this.pset(px, py, (pixels[i] == '1') ? color1 : (pixels[i] == '0') ? color0 : null);
            if (++px >= x + this.tileW) {
                px = x;
                py++;
            }
        }
	}
	
	fillTile(pixels, color1, color0) {
		for (let y = 0; y < this.rows; y++) {
			for (let x = 0; x < this.cols; x++) {
				this.drawTile(pixels, x, y, color0, color1);
			}
		}
	}

	drawRoom(room, timestamp = performance.now()) {
		const frameIndex = Math.floor(timestamp / this.animationDelay) % 2;

		// draw layout
		for (let y = 0; y < this.rows; y++) {
			for (let x = 0; x < this.cols; x++) {
				let tileIndex = room.layout[y * this.cols + x];
				let tileData = room["tile" + tileIndex];
				const frame = frameIndex === 1 && tileData.frame1
					? tileData.frame1 : tileData.frame0;
				this.drawTile(frame.gfx, x, y, frame.fgc, frame.bgc);
			}
		}
		// draw objects
		if (room.objects) {
			for (let obj of room.objects) {
				if (obj.visible !== false) {
					const frame = frameIndex === 1 && obj.tile.frame1
						? obj.tile.frame1 : obj.tile.frame0;
					this.drawTile(frame.gfx, obj.x, obj.y, frame.fgc, frame.bgc);
				}
			}
		}
	}
}
