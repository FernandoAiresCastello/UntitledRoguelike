class Player {
    x = 0;
    y = 0;
    currentRoom = null;
    inventory = [];
    gold = 0;
    health = 100;
    maxHealth = 100;
    weapon = {
        name: "Bare fists",
        damage: [1, 2]
    }

    draw = function() {
        display.drawTile("3a3a3a12ff122844", this.x, this.y, "#ddd", null);
    }

    moveTo = function(x, y) {
        this.x = x;
        this.y = y;
    }

    addToInventory = function(object) {
        this.inventory.push(object);
        ui.updateInventory(this.inventory);
    }

    removeFromInventory = function(object) {
        const objectIndex = this.inventory.indexOf(object);
        if (objectIndex === -1)
            return false;

        this.inventory.splice(objectIndex, 1);
        ui.updateInventory(this.inventory);
        return true;
    }

    doAction = function() {
        const object = this.currentRoom?.objects?.find(
            object => object.x === this.x && object.y === this.y
        );
        if (!object) {
            ui.say("There is nothing special here.");
            return;
        }

        if (object.type === ObjectType.ITEM) {
            this.takeItem(object);
        } else if (object.type === ObjectType.SCRIPT) {
            if (object.onPlayerAction) {
                object.onPlayerAction();
            }
        }
    }

    takeItem = function(item) {
        const objects = this.currentRoom.objects;
        objects.splice(objects.indexOf(item), 1);
        this.addToInventory(item);
        ui.say(`You take the ${item.name}.`);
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
            this.handleRoomTransition(direction, nextX, nextY);
            return;
        }

        const object = this.currentRoom?.objects?.find(
            object => object.x === nextX && object.y === nextY
        );

        if (this.getTileTypeAt(nextX, nextY) === TileType.SOLID) {
            return;
        }
        
        if (object) {
            if (object.type === ObjectType.ITEM) {
                ui.say(object.description);
            } else if (object.type === ObjectType.SCRIPT) {
                object.onPlayerTouch();
            } else if (object.type === ObjectType.ENEMY) {
                battle.engageEnemy(object);
            }
        }

        if ((!object || !object.solid) && object?.type !== ObjectType.ENEMY) {
            this.x = nextX;
            this.y = nextY;
        }
    }

    handleRoomTransition = function(direction, nextX, nextY) {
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
