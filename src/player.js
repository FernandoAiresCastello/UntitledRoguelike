const PlayerStatus = Object.freeze({
    NORMAL: "Normal"
});

class Player {

    currentRoom = null;
    x = 0;
    y = 0;
    steps = 0;

    respawnPoint = {
        room: null,
        x: 0,
        y: 0
    };
    
    inventory = [];
    gold = 0;
    health = 10;
    maxHealth = 10;
    oxygen = 10;
    maxOxygen = 10;
    weapon = {
        name: "Nothing",
        damage: [0, 0]
    }
    status = PlayerStatus.NORMAL;
    color = "#ffffb0";
    
    enemiesDefeated = 0;
    deathCount = 0;


    draw() {
        let tile;
        if (this.status === PlayerStatus.NORMAL && this.health > 0 && this.oxygen > 0) {
            tile = "3c7edbffdbe77e3c";
        } else {
            tile = "3c7edbffe7db7e3c";
        }
        display.drawTile(tile, this.x, this.y, this.color, null);
    }

    moveTo(x, y) {
        this.x = x;
        this.y = y;
    }

    addToInventory(object) {
        this.inventory.push(object);
        ui.updateInventory(this.inventory);
    }

    removeFromInventory(object) {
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

    getObjectAt(x, y) {
        return this.currentRoom?.objects?.find(object =>
            object.x === x && object.y === y
            && !(object.type === ObjectType.ENEMY && object.defeated === true)
        );
    }

    doAction() {
        const object = this.getObjectAt(this.x, this.y);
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

    takeItem(item) {
        if (!game.removeObjectFromRoom(this.currentRoom, item)) {
            ui.say("There is nothing here to take.");
            return;
        }

        this.addToInventory(item);
        ui.sayColor(`You take the ${item.name}.`, ui.messageColors.cyan);
    }

    earnGold(amount) {
        this.gold += amount;
        ui.updateStatus(this);
    }

    loseGold(amount) {
        player.gold -= amount;
        ui.updateStatus(player);
    }

    setGold(gold) {
        player.gold = gold;
        ui.updateStatus(player);
    }

    restoreHealth(amount) {
        this.health = Math.min(this.health + amount, this.maxHealth);
        ui.updateStatus(this);
    }

    restoreAllHealth() {
        this.health = this.maxHealth;
        ui.updateStatus(this);
    }

    increaseMaxHealth(amount) {
        this.maxHealth += amount;
        ui.updateStatus(this);
    }

    setMaxHealthAndRestoreFull(maxHealth) {
        this.maxHealth = maxHealth;
        this.health = maxHealth;
        ui.updateStatus(this);
    }

    async receiveDamage(amount) {
        if (this.health <= 0)
            return false;

        this.health = Math.max(0, this.health - amount);
        ui.updateStatus(this);

        if (this.health <= 0) {
            await this.die();
            return true;
        }

        return false;
    }

    async loseOxygen(amount) {
        if (this.oxygen <= 0)
            return false;

        this.oxygen = Math.max(0, this.oxygen - amount);
        ui.updateStatus(this);

        if (this.oxygen <= 0) {
            await this.die();
            return true;
        }

        return false;
    }

    restoreOxygen(amount) {
        this.oxygen = Math.min(this.oxygen + amount, this.maxOxygen);
        ui.updateStatus(this);
    }

    restoreAllOxygen() {
        this.oxygen = this.maxOxygen;
        ui.updateStatus(this);
    }

    increaseMaxOxygen(amount) {
        this.maxOxygen += amount;
        ui.updateStatus(this);
    }

    move(dx, dy) {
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

        const object = this.getObjectAt(nextX, nextY);

        const tile = this.getTileAt(nextX, nextY);
        const movementDirection = dx === 1 ? "east" : dx === -1 ? "west"
            : dy === 1 ? "south" : dy === -1 ? "north" : null;
        const blockedByTile = tile?.oneWay !== null && tile?.oneWay !== undefined
            ? tile.oneWay !== movementDirection
            : tile?.solid === true;
        if (blockedByTile) {
            this.applyTileDamage(tile);
            return;
        }
        
        if (object) {
            if (object.type === ObjectType.ITEM) {
                ui.say(object.description);
            } else if (object.type === ObjectType.ROBOT) {
                if (typeof object.onPlayerTouch === "function")
                    object.onPlayerTouch();
            } else if (object.type === ObjectType.ENEMY) {
                battle.engageEnemy(object);
            }
        }

        if (object?.type === ObjectType.ENEMY ? object.defeated === true : (!object || !object.solid)) {
            const room = this.currentRoom;
            const previousX = this.x;
            const previousY = this.y;
            this.x = nextX;
            this.y = nextY;
            this.transformTileOnLeave(room, previousX, previousY);
            this.steps++;
            this.applyMovementDamage(tile);
        }
    }

    transformTileOnLeave(room, x, y) {
        const cellIndex = y * display.cols + x;
        const tileIndex = room.layout[cellIndex];
        const tile = room.tiles[tileIndex];
        const replacement = tile?.transformOnLeave;
        if (replacement === null || replacement === undefined)
            return;
        if (typeof replacement !== "object" || !replacement.frame0)
            throw new Error(`Tile ${tileIndex} has an invalid transformOnLeave tile.`);

        const replacementIndex = room.tiles.push(structuredClone(replacement)) - 1;
        room.layout[cellIndex] = replacementIndex;
    }

    handleRoomTransition(direction, nextX, nextY) {
        const nextRoom = this.currentRoom?.exits?.[direction];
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
        const destinationRoom = game.getRoomByName(nextRoom);
        const destinationTileIndex = destinationRoom.layout[destinationY * display.cols + destinationX];
        const destinationTile = destinationRoom.tiles[destinationTileIndex];
        if (destinationTile?.oneWay !== null && destinationTile?.oneWay !== undefined
            && destinationTile.oneWay !== direction) {
            this.applyTileDamage(destinationTile);
            return;
        }
        game.transitionToRoom(nextRoom, destinationX, destinationY);
    }

    getTileAt(x, y) {
        if (!this.currentRoom)
            return null;

        if (!Number.isInteger(x) || !Number.isInteger(y)
            || x < 0 || x >= display.cols || y < 0 || y >= display.rows)
            return null;

        const tileIndex = this.currentRoom.layout[y * display.cols + x];
        return this.currentRoom.tiles[tileIndex] ?? null;
    }

    getTileTypeAt(x, y) {
        return this.getTileAt(x, y)?.type ?? null;
    }

    async applyTileDamage(tile) {
        if (!tile?.damage)
            return false;

        await ui.say(tile.damage.msg);
        await ui.sayColor(`You receive ${tile.damage.amount} damage.`, ui.messageColors.red);
        return await this.receiveDamage(tile.damage.amount);
    }

    async applyMovementDamage(tile) {
        if (await this.applyTileDamage(tile))
            return;

        const roomDamage = this.currentRoom?.roomDamage;
        if (!roomDamage || !Number.isInteger(roomDamage.steps)
            || roomDamage.steps <= 0 || this.steps % roomDamage.steps !== 0)
            return;

        if (roomDamage.type !== "health" && roomDamage.type !== "oxygen")
            throw new Error(`Invalid room damage type: ${roomDamage.type}`);

        if (roomDamage.msg) {
            await ui.say(roomDamage.msg);
        }

        if (roomDamage.type === "health") {
            await ui.sayColor(`You receive ${roomDamage.amount} damage.`, ui.messageColors.red);
            await this.receiveDamage(roomDamage.amount);
        } else {
            await ui.sayColor(`You lose ${roomDamage.amount} oxygen.`, ui.messageColors.red);
            await this.loseOxygen(roomDamage.amount);
        }
    }

    useItem(item) {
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
        const objectAtPosition = this.getObjectAt(this.x, this.y);
        if (objectAtPosition) {
            if (typeof objectAtPosition.onPlayerUseItem === "function") {
                objectAtPosition.onPlayerUseItem(item);
            } else {
                ui.say(noEffectMessage);
            }
            return;
        }

        // This order sets the priority: north, east, south, then west.
        const adjacentOffsets = [[0, -1], [1, 0], [0, 1], [-1, 0]];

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

    async die() {
        
        this.deathCount++;

        await ui.sayColor("R.I.P. You have died...", ui.messageColors.red);
        await util.pause(5000);

        // respawn
        const transitioned = await game.transitionToRoom(this.respawnPoint.room, this.respawnPoint.x, this.respawnPoint.y);
        if (!transitioned)
            return;

        // restore max health
        this.health = this.maxHealth;
        this.oxygen = this.maxOxygen;
        ui.updateStatus(this);
        await ui.say("Your guardian angel brings you back from the dead in a familiar location.");

        // lose gold
        const goldLost = util.randomValueUpToPercentage(this.gold, 50);
        this.loseGold(goldLost);
        if (goldLost > 0)
            await ui.say(`You've lost ${goldLost} gold.`);
    }
}
