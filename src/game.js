class Game {
	
	debugMode = false;
	roomTransition = null;
	roomFadeDuration = 400;

	getRoomByName(roomName) {
		if (typeof roomName !== "string")
			throw new Error("A room name is required.");

		const room = Object.values(rooms).find(candidate => candidate.name === roomName);
		if (!room)
			throw new Error(`Cannot find room "${roomName}".`);

		return room;
	}

	enterRoom(roomName, x = null, y = null) {
		const room = this.getRoomByName(roomName);

		if (x !== null && y !== null) {
			player.moveTo(x, y);
		}
		if (!player.respawnPoint.room) {
			player.respawnPoint.room = room;
			player.respawnPoint.x = player.x;
			player.respawnPoint.y = player.y;
		}

		player.currentRoom = room;
		room.visited = true;

		ui.printAreaName(room.name);
		ui.cls();

		if (room.description)
			ui.println(room.description + "\n");
	}

	transitionToRoom(room, x, y) {
		const roomName = typeof room === "string" ? room : room?.name;
		this.getRoomByName(roomName);

		if (this.roomTransition)
			return Promise.resolve(false);

		const gameInstance = this;
		return new Promise(function(resolve) {
			gameInstance.roomTransition = {
				roomName: roomName,
				x: x,
				y: y,
				phase: "out",
				startTime: performance.now(),
				resolve: resolve
			};
		});
	}

	drawFrame(timestamp) {
		display.cls("#000000");
		display.drawRoom(player.currentRoom, timestamp);
		player.draw();

		if (this.roomTransition) {
			const progress = Math.min(
				(timestamp - this.roomTransition.startTime) / this.roomFadeDuration,
				1
			);
			let visibleProgress;

			if (this.roomTransition.phase === "out") {
				visibleProgress = 1 - progress;
				if (progress >= 1) {
					player.transformTileOnLeave(player.currentRoom, player.x, player.y);
					this.enterRoom(this.roomTransition.roomName);
					player.moveTo(this.roomTransition.x, this.roomTransition.y);
					this.roomTransition.phase = "in";
					this.roomTransition.startTime = timestamp;
					visibleProgress = 0;
				}
			} else {
				visibleProgress = progress;
				if (progress >= 1) {
					const resolveTransition = this.roomTransition.resolve;
					this.roomTransition = null;
					resolveTransition(true);
				}
			}

			display.drawIrisMask(visibleProgress);
		}

		requestAnimationFrame(this.drawFrame.bind(this));
	}

	removeObjectFromRoom(room, object) {
		const objects = room?.objects;
		if (!Array.isArray(objects))
			return false;

		const objectIndex = objects.indexOf(object);
		if (objectIndex === -1)
			return false;

		objects.splice(objectIndex, 1);
		return true;
	}

	enemyDropItem(enemy, itemType) {
		const room = player.currentRoom;
		if (!Array.isArray(room?.objects) || !enemy)
			return false;

		const item = new Item(itemType, enemy.x, enemy.y);
		room.objects.push(item);
		ui.say(`${enemy.name} dropped an item!`);
		return true;
	}

	revealAllEnemies(room) {
		if (!Array.isArray(room?.objects))
			return;

		for (const object of room.objects) {
			if (object.type === ObjectType.ENEMY && !object.defeated) {
				object.visible = true;
			}
		}
	}

	respawnAllEnemies(room) {
		if (!Array.isArray(room?.objects))
			return;

		for (const object of room.objects) {
			if (object.type === ObjectType.ENEMY && object.defeated) {
				object.visible = true;
				object.defeated = false;
				object.health = object.initialHealth;
			}
		}
	}
}
