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
    MAGIC_ORB_2: "magic_orb_2"
});

const ItemTemplates = Object.freeze({
    [ItemType.MAGIC_ORB_1]: Object.freeze({
        name: "Magic Orb 1",
        tile: ["3874fafafa743800", "#fff"],
        description: "A glowing orb pulsates with a soft light."
    }),
    [ItemType.MAGIC_ORB_2]: Object.freeze({
        name: "Magic Orb 2",
        tile: ["3874fafafa743800", "#fff"],
        description: "Another glowing orb pulsates with a soft light."
    })
});
