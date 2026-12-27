class Item {
    constructor(itemType, x, y, options = {}) {
        const template = ItemTemplates[itemType];
        if (!template)
            throw new Error(`Unknown item type: ${itemType}`);

        Object.assign(this,
            template,
            {
                tile: {
                    frame0: { ...template.tile.frame0 },
                    ...(template.tile.frame1 ? { frame1: { ...template.tile.frame1 } } : {})
                }
            },
            options,
            { type: ObjectType.ITEM, itemType, x, y }
        );
    }
}
//-----------------------------------------------------------------------------
const ItemType = Object.freeze({
    LIGHT_ORB: "light_orb",
    SHOVEL: "shovel",
    POTION: "potion",
    SILVER_KEY: "silver_key",
    DEBUG_SWORD: "debug_sword",
    WOODEN_SWORD: "wooden_sword",
    IRON_SWORD: "iron_sword",
    MAX_TONIC: "max_tonic",
    ENEMY_REVEAL: "enemy_reveal",
    ENEMY_RESPAWN: "enemy_respawn",
});

const ItemTemplates = Object.freeze({

//-----------------------------------------------------------------------------
[ItemType.LIGHT_ORB]: Object.freeze({
    name: "Light Orb",
    tile: {
        frame0: { gfx: "3874fafafa743800", fgc: "#ffffff" },
        frame1: { gfx: "3874fafafa743800", fgc: "#d0d0d0" }
    },
    description: "A glowing crystal orb pulsates with a soft light."
}),
//-----------------------------------------------------------------------------
[ItemType.SHOVEL]: Object.freeze({
    name: "Shovel",
    tile: {
        frame0: { gfx: "3c181818ffdb5a3c", fgc: "#ffa600" }
    },
    description: "A shovel for digging in soft dirt."
}),
//-----------------------------------------------------------------------------
[ItemType.POTION]: Object.freeze({
    name: "Potion",
    tile: {
        frame0: { gfx: "003c183c7a7e3c00", fgc: "#00ffbf" }
    },
    description: "A potion that restores 10 health.",
    onPlayerUse: function() {
        player.removeFromInventory(this);
        const restoredHealth = 10;
        player.restoreHealth(restoredHealth);
        ui.sayColor(`The potion restores ${restoredHealth} health.`, ui.messageColors.green);
    }
}),
//-----------------------------------------------------------------------------
[ItemType.MAX_TONIC]: Object.freeze({
    name: "Max Tonic",
    tile: {
        frame0: { gfx: "003c183c7a7e3c00", fgc: "#ff00d4" }
    },
    description: "A tonic that increases your maximum health by 100 and also restores you to full health.",
    onPlayerUse: function() {
        player.removeFromInventory(this);
        const maxHealthIncreased = 100;
        player.increaseMaxHealth(maxHealthIncreased);
        player.restoreAllHealth();
        ui.sayColor(`Your maximum health is increased by ${maxHealthIncreased}. Your health has been fully restored.`, ui.messageColors.green);
    }
}),
//-----------------------------------------------------------------------------
[ItemType.ENEMY_REVEAL]: Object.freeze({
    name: "Enemy Reveal",
    tile: {
        frame0: { gfx: "3f627e427e46fc00", fgc: "#f0d540" }
    },
    description: "A magic scroll that reveals all enemies in the current location.",
    onPlayerUse: function() {
        game.revealAllEnemies(player.currentRoom);
        ui.say("All enemies in the this location have been revealed!");
    }
}),
//-----------------------------------------------------------------------------
[ItemType.ENEMY_RESPAWN]: Object.freeze({
    name: "Enemy Respawn",
    tile: {
        frame0: { gfx: "3f627e427e46fc00", fgc: "#f0d540" }
    },
    description: "A magic scroll that respawns all defeated enemies back with full health.",
    onPlayerUse: function() {
        game.respawnAllEnemies(player.currentRoom);
        ui.say("All enemies in this location have respawned!");
    }
}),
//-----------------------------------------------------------------------------
[ItemType.SILVER_KEY]: Object.freeze({
    name: "Silver Key",
    tile: {
        frame0: { gfx: "00386c3810181000", fgc: "#b3b1ad" }
    },
    description: "A silver key to unlock a silver door."
}),
//-----------------------------------------------------------------------------
[ItemType.DEBUG_SWORD]: Object.freeze({
    name: "Debug Sword",
    tile: {
        frame0: { gfx: "03070e1cb8706090", fgc: "#ffffff" }
    },
    description: "A sword for debugging purposes.",
    onPlayerUse: function() {
        player.setWeapon(this.name, [50, 50]);
    }
}),
//-----------------------------------------------------------------------------
[ItemType.WOODEN_SWORD]: Object.freeze({
    name: "Wooden Sword",
    tile: {
        frame0: { gfx: "03070e1cb8706090", fgc: "#a35616" }
    },
    description: "A light but sturdy, sharp sword made of oak wood.",
    onPlayerUse: function() {
        player.setWeapon(this.name, [1, 2]);
    }
}),
//-----------------------------------------------------------------------------
[ItemType.IRON_SWORD]: Object.freeze({
    name: "Iron Sword",
    tile: {
        frame0: { gfx: "03070e1cb8706090", fgc: "#c7c7c7" }
    },
    description: "A broad sword made of iron.",
    onPlayerUse: function() {
        player.setWeapon(this.name, [3, 5]);
    }
}),
//-----------------------------------------------------------------------------

});
