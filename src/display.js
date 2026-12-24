class Display {
	ctx = null;
	canvas = null;
	pixelW = 5;
	pixelH = 4;
	tileW = 8;
	tileH = 8;
	tileSize = this.tileW * this.tileH;
	cols = 11;
	rows = 11;
	
	constructor() {
		this.canvas = document.querySelector("#map");
		this.ctx = this.canvas.getContext("2d");
		this.canvas.width = this.cols * this.tileW * this.pixelW;
		this.canvas.height = this.rows * this.tileH * this.pixelH;
	}

	cls = function(color) {
		this.ctx.fillStyle = color;
		this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
	}

	fadeToBlack = function(opacity) {
		this.ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`;
		this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
	}

	pset = function(x, y, color) {
		if (!color)
			return;
		this.ctx.fillStyle = color;
		this.ctx.fillRect(x * this.pixelW, y * this.pixelH, this.pixelW, this.pixelH);
	}
	
	drawTile = function(pixels, x, y, color1, color0) {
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
	
	fillTile = function(pixels, color1, color0) {
		for (let y = 0; y < this.rows; y++) {
			for (let x = 0; x < this.cols; x++) {
				this.drawTile(pixels, x, y, color0, color1);
			}
		}
	}

	drawRoom = function(room, timestamp = performance.now()) {
		const frameIndex = Math.floor(timestamp / 500) % 2;

		// draw layout
		for (let y = 0; y < this.rows; y++) {
			for (let x = 0; x < this.cols; x++) {
				let tileIndex = room.layout[y * this.cols + x];
				let tileData = room["tile" + tileIndex];
				const frame = frameIndex === 1 && tileData.frame1
					? tileData.frame1
					: tileData.frame0;
				this.drawTile(frame.gfx, x, y, frame.fgc, frame.bgc);
			}
		}
		// draw objects
		if (room.objects) {
			for (let obj of room.objects) {
				if (obj.visible !== false) {
					const frame = frameIndex === 1 && obj.tile.frame1
						? obj.tile.frame1
						: obj.tile.frame0;
					this.drawTile(frame.gfx, obj.x, obj.y, frame.fgc, frame.bgc);
				}
			}
		}
	}
}
