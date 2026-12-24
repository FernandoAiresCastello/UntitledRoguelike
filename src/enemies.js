class EnemyFactory {
    static createEnemyObject(enemyType, x, y, visible = false) {
        const template = EnemyTemplates[enemyType];
        if (!template)
            throw new Error(`Unknown enemy type: ${enemyType}`);

        return {
            ...template,
            tile: [...template.tile],
            type: ObjectType.ENEMY,
            enemyType,
            x,
            y,
            visible
        };
    }
}

const EnemyType = Object.freeze({
    BLUE_SLIME: "blue_slime",
    GREEN_SLIME: "green_slime",
});

const EnemyTemplates = Object.freeze({
    [EnemyType.BLUE_SLIME]: Object.freeze({
        name: "Blue Slime",
        encounterMessage: "A blue slime emerges!",
        defeatMessage: "The blue slime dissolves into a puddle of goo.",
        tile: ["3c72f9fdfd7d7ffe", "#00ffff"],
        health: 2,
        gold: 3,
        attacks: [
            {
                description: "The slime bounces towards you and splashes!",
                damage: [1, 3],
            }
        ]
    }),
    [EnemyType.GREEN_SLIME]: Object.freeze({
        name: "Green Slime",
        encounterMessage: "A green slime emerges!",
        defeatMessage: "The green slime dissolves into a puddle of goo.",
        tile: ["3c72f9fdfd7d7ffe", "#00ff00"],
        health: 3,
        attacks: [
            {
                description: "The slime bounces towards you and splashes!",
                damage: [2, 4],
            }
        ],
        onDefeated: function() {
            enemyDropItem(this, ItemType.KEY);
        }
    })
});
