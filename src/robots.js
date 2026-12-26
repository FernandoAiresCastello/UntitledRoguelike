class Robot {
    constructor(robotType, x, y, options = {}) {
        const template = RobotTemplates[robotType];
        if (!template)
            throw new Error(`Unknown robot type: ${robotType}`);

        Object.assign(this,
            template,
            {
                tile: {
                    frame0: { ...template.tile.frame0 },
                    ...(template.tile.frame1 ? { frame1: { ...template.tile.frame1 } } : {})
                }
            },
            options,
            { type: ObjectType.ROBOT, robotType, x, y }
        );
    }
}

const RobotType = Object.freeze({
    DBG_WELCOME_SIGN: "welcome_sign",
    DBG_BURIED_GOLD: "buried_gold",
    DBG_WARP_1: "warp",
    INFO_DUMP: "info_dump",
    GOLD_COINS: "gold_coins",
    GOLD_VAULT_GUARD: "gold_vault_guard",
    SILVER_LOCK: "lock"
});

const RobotTemplates = Object.freeze({
    [RobotType.DBG_WELCOME_SIGN]: Object.freeze({
        solid: true,
        tile: {
            frame0: { gfx: "18ff81ffff181818", fgc: "#a35616" }
        },
        onPlayerTouch: function() {
            ui.say("The sign says: \"Welcome to the Debug Forest! In this forest we do lots of debugging activities.\"");
        }
    }),
    [RobotType.DBG_BURIED_GOLD]: Object.freeze({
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
                await ui.sayColor(`You've unearthed ${goldFound} gold!`, ui.messageColors.yellow);
                game.removeObjectFromRoom(player.currentRoom, this);
            }
        }
    }),
    [RobotType.DBG_WARP_1]: Object.freeze({
        solid: false,
        tile: {
            frame0: { gfx: "ff81bda5a5bd81ff", fgc: "#ff00ff", bgc: "#00ffff" },
            frame1: { gfx: "ff81bda5a5bd81ff", fgc: "#00ffff", bgc: "#ff00ff" }
        },
        onPlayerTouch: async function() {
            await ui.say("A shimmering portal transports you back to the west forest...");
            await util.pause(3000);
            game.transitionToRoom(rooms.debugForestWest, 1, 9);
        }
    }),
    [RobotType.INFO_DUMP]: Object.freeze({
        solid: true,
        tile: {
            frame0: { gfx: "7effdbffffc3e77e", fgc: "#ffffff" },
        },
        onPlayerTouch: async function() {
            const hours = Math.floor(performance.now() / 3600000);
            const minutes = Math.floor(performance.now() / 60000);
            const seconds = Math.floor(performance.now() / 1000);

            await ui.say(`The wise old man says:\n\n` +
                `You have walked ${player.steps} steps.\n` + 
                `You have been in this universe for ${hours} hours, ${minutes} minutes and ${seconds} seconds.`);
        }
    }),
    [RobotType.GOLD_VAULT_GUARD]: Object.freeze({
        solid: true,
        tile: {
            frame0: { gfx: "7effdbffffc3e77e", fgc: "#ffffff" },
        },
        onPlayerTouch: function() {
            ui.say("I've been ransacked! My vault was once full of riches in gold and diamonds! " +
                "Now there's only a few coins in the back... Oh well, you can have them. I'm an old man I have no need for treasures.");
        }
    }),
    [RobotType.GOLD_COINS]: Object.freeze({
        tile: {
            frame0: { gfx: "60f0f0660f0f0600", fgc: "#ffff40" }
        },
        onPlayerAction: function() {
            const goldAmount = 10;
            player.earnGold(goldAmount);
            game.removeObjectFromRoom(player.currentRoom, this);
            ui.sayColor(`You've grabbed ${goldAmount} gold!`, ui.messageColors.yellow);
        }
    }),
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
    })
});
