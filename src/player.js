class Player {
    x = 0;
    y = 0;
    currentRoom = null;
    respawnPoint = {
        room: null,
        x: 0,
        y: 0
    };
    inventory = [];
    gold = 0;
    health = 10;
    maxHealth = 10;
    weapon = {
        name: "Nothing",
        damage: [0, 0]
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

    setWeapon(name, damage, showMessage = true) {
        this.weapon.name = name;
        this.weapon.damage = damage;
        ui.updateStatus(this);
        if (showMessage) {
            ui.say(`You've equipped the ${this.weapon.name}.`);
        }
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
        } else if (object.type === ObjectType.ROBOT) {
            if (object.onPlayerAction) {
                object.onPlayerAction();
            }
        }
    }

    takeItem = function(item) {
        if (!game.removeObjectFromRoom(this.currentRoom, item)) {
            ui.say("There is nothing here to take.");
            return;
        }

        this.addToInventory(item);
        ui.say(`You take the ${item.name}.`);
    }

    earnGold = function(amount) {
        this.gold += amount;
        ui.updateStatus(this);
    }

    loseGold = function(amount) {
        player.gold -= amount;
        ui.updateStatus(player);
    }

    restoreHealth = function(amount) {
        this.health = Math.min(this.health + amount, this.maxHealth);
        ui.updateStatus(this);
    }

    move = function(dx, dy) {
        if (this.health <= 0 || util.isPaused)
            return;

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
            } else if (object.type === ObjectType.ROBOT) {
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
        game.transitionToRoom(nextRoom, destinationX, destinationY);
    }

    getTileTypeAt = function(x, y) {
        if (!this.currentRoom)
            return null;

        if (!Number.isInteger(x) || !Number.isInteger(y)
            || x < 0 || x >= display.cols || y < 0 || y >= display.rows)
            return null;

        const tileIndex = this.currentRoom.layout[y * display.cols + x];
        const tile = this.currentRoom["tile" + tileIndex];
        return tile ? tile.type : null;
    }

    useItem = function(item) {
        if (this.health <= 0 || ui.isSaying || util.isPaused)
            return;

        if (typeof item?.onPlayerUse === "function") {
            item.onPlayerUse();
            return;
        }

        const noEffectMessage = "You can't use that here.";

        const objects = this.currentRoom?.objects;
        // Without room objects, there is no target for the item.
        if (!objects) {
            ui.say(noEffectMessage);
            return;
        }

        // Prefer an object on the player's tile over any adjacent object.
        const objectAtPosition = objects.find(
            object => object.x === this.x && object.y === this.y
        );
        if (objectAtPosition) {
            if (typeof objectAtPosition.onPlayerUseItem === "function") {
                objectAtPosition.onPlayerUseItem(item);
            } else {
                ui.say(noEffectMessage);
            }
            return;
        }

        // This order sets the priority: north, east, south, then west.
        const adjacentOffsets = [
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0]
        ];

        for (const [dx, dy] of adjacentOffsets) {
            // Only solid objects can be targeted from an adjacent tile.
            const adjacentObject = objects.find(
                object => object.x === this.x + dx
                    && object.y === this.y + dy
                    && object.solid
            );
            if (!adjacentObject)
                continue;

            // Stop after the first solid object, even if it has no item handler.
            if (typeof adjacentObject.onPlayerUseItem === "function") {
                adjacentObject.onPlayerUseItem(item);
            } else {
                ui.say(noEffectMessage);
            }
            return;
        }

        ui.say(noEffectMessage);
    }
}
