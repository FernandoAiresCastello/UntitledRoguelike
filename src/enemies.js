const EnemyType = Object.freeze({
    BLUE_SLIME: "blue_slime",
    GREEN_SLIME: "green_slime",
});

const EnemyTemplates = Object.freeze({
    [EnemyType.BLUE_SLIME]: Object.freeze({
        name: "Blue Slime",
        encounterMessage: "A blue slime emerges!",
        tile: ["3c72f9fdfd7d7ffe", "#00ffff"],
        health: 2,
        gold: 3,
    }),
    [EnemyType.GREEN_SLIME]: Object.freeze({
        name: "Green Slime",
        encounterMessage: "A green slime emerges!",
        tile: ["3c72f9fdfd7d7ffe", "#00ff00"],
        health: 3,
        gold: 5,
    })
});

function createEnemyObject(enemyType, x, y, visible = false) {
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
