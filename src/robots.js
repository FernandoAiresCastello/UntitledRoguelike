class Robot {
    constructor(robotType, x, y, options = {}) {
        const template = RobotTemplates[robotType];
        if (!template)
            throw new Error(`Unknown robot type: ${robotType}`);

        const tile = options.tile ?? template.tile;
        if (!tile?.frame0)
            throw new Error(`Robot type ${robotType} requires a tile with frame0.`);

        Object.assign(this,
            template,
            options,
            {
                tile: {
                    ...tile,
                    frame0: { ...tile.frame0 },
                    ...(tile.frame1 ? { frame1: { ...tile.frame1 } } : {})
                }
            },
            { type: ObjectType.ROBOT, robotType, x, y }
        );
    }
}
//-----------------------------------------------------------------------------
const RobotType = Object.freeze({
    TEXT: "text",
    INFO_DUMP: "info_dump",
    WARP: "warp",
    BURIED_GOLD: "buried_gold",
    GOLD_COINS: "gold_coins",
    TREASURE_CHEST: "treasure_chest",
    SILVER_LOCK: "silver_lock"
});

const RobotTemplates = Object.freeze({

//-----------------------------------------------------------------------------
[RobotType.TEXT]: Object.freeze({
    onPlayerTouch: function() {
        ui.say(this.text);
    }
}),
//-----------------------------------------------------------------------------
[RobotType.BURIED_GOLD]: Object.freeze({
    tile: {
        frame0: { gfx: "0008004000040000", fgc: "#a35616" }
    },
    onPlayerTouch: function() {
        ui.say("The dirt seems unusually soft in this spot.");
    },
    onPlayerAction: function() {
        ui.say("You could dig here using a shovel.");
    },
    onPlayerUseItem: async function(item) {
        if (item.itemType === ItemType.SHOVEL) {
            await ui.say("You dig into the soft dirt...");
            player.earnGold(this.amount);
            await ui.sayColor(`You've unearthed ${this.amount} gold!`, ui.messageColors.yellow);
            game.removeObjectFromRoom(player.currentRoom, this);
        }
    }
}),
//-----------------------------------------------------------------------------
[RobotType.WARP]: Object.freeze({
    solid: false,
    tile: {
        frame0: { gfx: "ff81bda5a5bd81ff", fgc: "#ff00ff", bgc: "#00ffff" },
        frame1: { gfx: "ff81bda5a5bd81ff", fgc: "#00ffff", bgc: "#ff00ff" }
    },
    onPlayerTouch: async function() {
        if (!this.instant) {
            await ui.say("A shimmering portal transports you somewhere else...");
            await util.pause(3000);
        }
        game.transitionToRoom(this.destRoom, this.destX, this.destY);
    }
}),
//-----------------------------------------------------------------------------
[RobotType.INFO_DUMP]: Object.freeze({
    solid: true,
    tile: {
        frame0: { gfx: "7effdbffffc3e77e", fgc: "#ffffff" },
    },
    onPlayerTouch: async function() {
        const totalSeconds = Math.floor(performance.now() / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const elapsedTime = `${hours} ${hours === 1 ? "hour" : "hours"}, ` +
            `${minutes} ${minutes === 1 ? "minute" : "minutes"} and ` +
            `${seconds} ${seconds === 1 ? "second" : "seconds"}`;
        const roomCount = Object.keys(rooms).length;
        const visitedRoomCount = Object.values(rooms).filter(room => room.visited).length;

        await ui.say(`The wise old man says:\n\n` +
            `You have walked ${player.steps} steps.\n` + 
            `You have visited ${visitedRoomCount} out of ${roomCount} locations.\n` +
            `You have defeated ${player.enemiesDefeated} enemies.\n` + 
            `You have died ${player.deathCount} times.\n` + 
            `You have been playing for ${elapsedTime}.`
        );
    }
}),
//-----------------------------------------------------------------------------
[RobotType.GOLD_COINS]: Object.freeze({
    tile: {
        frame0: { gfx: "60f0f0660f0f0600", fgc: "#ffff40" }
    },
    onPlayerAction: function() {
        player.earnGold(this.amount);
        game.removeObjectFromRoom(player.currentRoom, this);
        ui.sayColor(`You've grabbed ${this.amount} gold!`, ui.messageColors.yellow);
    }
}),
//-----------------------------------------------------------------------------
[RobotType.TREASURE_CHEST]: Object.freeze({
    tile: {
        frame0: { gfx: "fe82b2e2fee6fe00", fgc: "#d0d010", bgc: "#909010" }
    },
    onPlayerTouch: function() {
        ui.say("There's a treasure chest here.");
    },
    onPlayerAction: async function() {
        await ui.say("You open the treasure chest...");
        await ui.sayColor(`You found ${this.item.name} inside!`, ui.messageColors.cyan);
        player.addToInventory(this.item);
        game.removeObjectFromRoom(player.currentRoom, this);
    }
}),
//-----------------------------------------------------------------------------
[RobotType.SILVER_LOCK]: Object.freeze({
    solid: true,
    tile: {
        frame0: { gfx: "7ec793c7ede7efff", fgc: "#b3b1ad", bgc: "#000000" }
    },
    onPlayerTouch: function() {
        ui.say("The silver door is locked.");
    },
    onPlayerUseItem: function(item) {
        if (item.itemType === ItemType.SILVER_KEY) {
            game.removeObjectFromRoom(player.currentRoom, this);
            ui.say("You unlock the door.");
            player.removeFromInventory(item);
        }
    }
}),
//-----------------------------------------------------------------------------

});
