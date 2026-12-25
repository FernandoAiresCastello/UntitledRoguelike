class Game {
	
	roomTransition = null;
	roomFadeDuration = 400;

	enterRoom = function(room, x = null, y = null) {
		if (x !== null && y !== null) {
			player.moveTo(x, y);
		}
		if (!player.respawnPoint.room) {
			player.respawnPoint.room = room;
			player.respawnPoint.x = player.x;
			player.respawnPoint.y = player.y;
		}

		player.currentRoom = room;
		ui.printAreaName(room.title);
		ui.cls();
		ui.println(room.description);
		ui.println();
	}

	transitionToRoom = function(room, x, y) {
		if (this.roomTransition)
			return Promise.resolve(false);

		const gameInstance = this;
		return new Promise(function(resolve) {
			gameInstance.roomTransition = {
				room: room,
				x: x,
				y: y,
				phase: "out",
				startTime: performance.now(),
				resolve: resolve
			};
		});
	}

	drawFrame = function(timestamp) {
		display.cls("#000000");
		display.drawRoom(player.currentRoom, timestamp);
		player.draw();

		if (this.roomTransition) {
			const progress = Math.min(
				(timestamp - this.roomTransition.startTime) / this.roomFadeDuration,
				1
			);
			let opacity;

			if (this.roomTransition.phase === "out") {
				opacity = progress;
				if (progress >= 1) {
					this.enterRoom(this.roomTransition.room);
					player.moveTo(this.roomTransition.x, this.roomTransition.y);
					this.roomTransition.phase = "in";
					this.roomTransition.startTime = timestamp;
				}
			} else {
				opacity = 1 - progress;
				if (progress >= 1) {
					const resolveTransition = this.roomTransition.resolve;
					this.roomTransition = null;
					resolveTransition(true);
				}
			}

			display.fadeToBlack(opacity);
		}

		requestAnimationFrame(this.drawFrame.bind(this));
	}

	removeObjectFromRoom = function(room, object) {
		const objects = room?.objects;
		if (!Array.isArray(objects))
			return false;

		const objectIndex = objects.indexOf(object);
		if (objectIndex === -1)
			return false;

		objects.splice(objectIndex, 1);
		return true;
	}

	enemyDropItem = function(enemy, itemType) {
		const room = player.currentRoom;
		if (!Array.isArray(room?.objects) || !enemy)
			return false;

		const item = ItemFactory.createItemObject(itemType, enemy.x, enemy.y);
		room.objects.push(item);
		ui.say(`${enemy.name} dropped an item!`);
		return true;
	}
}
