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
        const nextX = this.x + dx;
        const nextY = this.y + dy;
        let direction = null;

        if (nextX < 0) {
            direction = "west";
        } else if (nextX >= display.cols) {
            direction = "east";
        } else if (nextY < 0) {
            direction = "north";
        } else if (nextY >= display.rows) {
            direction = "south";
        }

        if (direction) {
            const nextRoom = this.currentRoom && this.currentRoom[direction];
            if (!nextRoom) {
                ui.say("An unseen force blocks your path...");
                return;
            }

            let destinationX = nextX;
            let destinationY = nextY;
            if (direction === "west") {
                destinationX = display.cols - 1;
            } else if (direction === "east") {
                destinationX = 0;
            } else if (direction === "north") {
                destinationY = display.rows - 1;
            } else {
                destinationY = 0;
            }
            transitionToRoom(nextRoom, destinationX, destinationY);
            return;
        }

        if (this.getTileTypeAt(nextX, nextY) === "solid") {
            //ui.say("You can't move there!");
            return;
        }

        this.x = nextX;
        this.y = nextY;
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
