class ItemFactory {
    static createItemObject(itemType, x, y) {
        const template = ItemTemplates[itemType];
        if (!template)
            throw new Error(`Unknown item type: ${itemType}`);

        return {
            ...template,
            tile: [...template.tile],
            type: ObjectType.ITEM,
            itemType,
            x,
            y
        };
    }
}

const ItemType = Object.freeze({
    MAGIC_ORB_1: "magic_orb_1",
    SHOVEL: "shovel",
    POTION: "potion",
    KEY: "key"
});

const ItemTemplates = Object.freeze({
    [ItemType.MAGIC_ORB_1]: Object.freeze({
        name: "Magic Orb 1",
        tile: ["3874fafafa743800", "#fff"],
        description: "A glowing orb pulsates with a soft light."
    }),
    [ItemType.SHOVEL]: Object.freeze({
        name: "Shovel",
        tile: ["3c181818ffdb5a3c", "#ffa600"],
        description: "A sturdy shovel for digging."
    }),
    [ItemType.POTION]: Object.freeze({
        name: "Potion",
        tile: ["003c183c7a7e3c00", "#00ffbf"],
        description: "A potion that restores a little health.",
        onPlayerUse: function() {
            player.removeFromInventory(this);
            const restoredHealth = 10;
            player.restoreHealth(restoredHealth);
            ui.say(`The potion restored ${restoredHealth} health.`);
        }
    }),
    [ItemType.KEY]: Object.freeze({
        name: "Key",
        tile: ["00386c3810181000", "#b3b1ad"],
        description: "A key to open a locked door."
    })
});
