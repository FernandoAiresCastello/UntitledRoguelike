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
    ORB: "orb",
    SHOVEL: "shovel",
    POTION: "potion",
    KEY: "key",
    WOODEN_SWORD: "wooden_sword"
});

const ItemTemplates = Object.freeze({
    [ItemType.ORB]: Object.freeze({
        name: "Orb",
        tile: ["3874fafafa743800", "#fff"],
        description: "A glowing orb pulsates with a soft light."
    }),
    [ItemType.SHOVEL]: Object.freeze({
        name: "Shovel",
        tile: ["3c181818ffdb5a3c", "#ffa600"],
        description: "A bronze shovel for digging."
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
    }),
    [ItemType.WOODEN_SWORD]: Object.freeze({
        name: "Wooden Sword",
        tile: ["03070e1cb8706090", "#926347"],
        description: "A light but sturdy and sharp sword made of oak wood.",
        onPlayerUse: function() {
            player.setWeapon(this.name, [1, 2]);
        }
    })
});
