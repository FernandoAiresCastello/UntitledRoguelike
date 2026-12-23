class Player {
    x = 0;
    y = 0;
    currentRoom = null;

    draw = function() {
        display.drawTile("3a3a3a12ff122844", this.x, this.y, "#ddd", null);
    }

    moveTo = function(x, y) {
        this.x = x;
        this.y = y;
    }

    move = function(dx, dy) {
        if (this.getTileTypeAt(this.x + dx, this.y + dy) === "solid")
            return;

        this.x += dx;
        this.y += dy;
    }

    getTileTypeAt = function(x, y) {
        if (!this.currentRoom)
            return null;

        if (!Number.isInteger(x) || !Number.isInteger(y)
            || x < 0 || x >= display.cols || y < 0 || y >= display.rows)
            return null;

        const tileIndex = this.currentRoom.layout[y * display.cols + x];
        const tile = this.currentRoom["tile" + tileIndex];
        return tile ? tile[3] ?? null : null;
    }
}
