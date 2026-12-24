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
    SOFT_DIRT: "soft_dirt",
    WARP_1: "warp"
});

const RobotTemplates = Object.freeze({
    [RobotType.WELCOME_SIGN]: Object.freeze({
        solid: true,
        tile: ["18ff81ffff181818", "#a35616"],
        onPlayerTouch: function() {
            ui.say("The sign says: \"Welcome to the Tutorial Forest!\"");
        }
    }),
    [RobotType.SOFT_DIRT]: Object.freeze({
        tile: ["0008004000040000", "#a35616"],
        onPlayerTouch: function() {
            ui.say("The dirt seems unusually soft in this spot.");
        },
        onPlayerAction: function() {
            ui.say("You could dig here if you had a shovel.");
        }
    }),
    [RobotType.WARP_1]: Object.freeze({
        solid: false,
        tile: ["3c409ea1a599423c", "#ff00ff"],
        message: "A shimmering portal transports you back to the west forest...",
        destinationRoom: function() {
            return testRoom;
        },
        destinationX: 5,
        destinationY: 7,
        onPlayerTouch: async function() {
            await ui.say(this.message);
            transitionToRoom(this.destinationRoom(), this.destinationX, this.destinationY);
        }
    })
});
