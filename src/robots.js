class RobotFactory {
    static createRobotObject(robotType, x, y) {
        const template = RobotTemplates[robotType];
        if (!template)
            throw new Error(`Unknown robot type: ${robotType}`);

        return {
            ...template,
            tile: {
                frame0: { ...template.tile.frame0 },
                ...(template.tile.frame1 ? { frame1: { ...template.tile.frame1 } } : {})
            },
            type: ObjectType.ROBOT,
            robotType,
            x,
            y
        };
    }
}

const RobotType = Object.freeze({
    WELCOME_SIGN: "welcome_sign",
    BURIED_GOLD: "buried_gold",
    WARP_1: "warp",
    LOCK: "lock"
});

const RobotTemplates = Object.freeze({
    [RobotType.WELCOME_SIGN]: Object.freeze({
        solid: true,
        tile: {
            frame0: { gfx: "18ff81ffff181818", fgc: "#a35616" }
        },
        onPlayerTouch: function() {
            ui.say("The sign says: \"Welcome to the Debug Forest! In this forest we do lots of debugging activities.\"");
        }
    }),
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
                const goldFound = 5;
                player.earnGold(goldFound);
                await ui.say(`You've unearthed ${goldFound} gold!`);
                game.removeObjectFromRoom(player.currentRoom, this);
            }
        }
    }),
    [RobotType.WARP_1]: Object.freeze({
        solid: false,
        tile: {
            frame0: { gfx: "3c409ea1a599423c", fgc: "#ff00ff" },
            frame1: { gfx: "c3bf615e5a66bdc3", fgc: "#ff00ff" }
        },
        destinationRoom: function() {
            return rooms.debugForestWest;
        },
        destinationX: 5,
        destinationY: 7,
        onPlayerTouch: async function() {
            await ui.say("A shimmering portal transports you back to the west forest...");
            await util.pause(3000);
            game.transitionToRoom(this.destinationRoom(), this.destinationX, this.destinationY);
        }
    }),
    [RobotType.LOCK]: Object.freeze({
        solid: true,
        tile: {
            frame0: { gfx: "7ec793c7ede7efff", fgc: "#b3b1ad", bgc: "#000000" }
        },
        onPlayerTouch: function() {
            ui.say("The door is locked.");
        },
        onPlayerUseItem: function(item) {
            if (item.itemType === ItemType.KEY) {
                game.removeObjectFromRoom(player.currentRoom, this);
                ui.say("You unlock the door.");
                player.removeFromInventory(item);
            }
        }
    })
});
