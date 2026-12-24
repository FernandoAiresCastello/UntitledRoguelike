class RobotFactory {
    static createRobotObject(robotType, x, y) {
        const template = RobotTemplates[robotType];
        if (!template)
            throw new Error(`Unknown robot type: ${robotType}`);

        return {
            ...template,
            tile: [...template.tile],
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
        tile: ["18ff81ffff181818", "#a35616"],
        onPlayerTouch: function() {
            ui.say("The sign says: \"Welcome to the Debug Forest! In this forest we do lots of debugging activities.\"");
        }
    }),
    [RobotType.BURIED_GOLD]: Object.freeze({
        tile: ["0008004000040000", "#a35616"],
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
                player.grabGold(goldFound);
                await ui.say(`You've unearthed ${goldFound} gold!`);
                removeObjectFromRoom(player.currentRoom, this);
            }
        }
    }),
    [RobotType.WARP_1]: Object.freeze({
        solid: false,
        tile: ["3c409ea1a599423c", "#ff00ff"],
        message: "A shimmering portal transports you back to the west forest...",
        destinationRoom: function() {
            return rooms.debugForestWest;
        },
        destinationX: 5,
        destinationY: 7,
        onPlayerTouch: async function() {
            await ui.say(this.message);
            transitionToRoom(this.destinationRoom(), this.destinationX, this.destinationY);
        }
    }),
    [RobotType.LOCK]: Object.freeze({
        solid: true,
        tile: ["7ec793c7ede7efff", "#b3b1ad", "#000000"],
        onPlayerTouch: function() {
            ui.say("The door is locked.");
        },
        onPlayerUseItem: function(item) {
            if (item.itemType === ItemType.KEY) {
                removeObjectFromRoom(player.currentRoom, this);
                ui.say("You unlock the door.");
                player.removeFromInventory(item);
            }
        }
    })
});
