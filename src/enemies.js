class Enemy {
    constructor(enemyType, x, y, options = {}) {
        const template = EnemyTemplates[enemyType];
        if (!template)
            throw new Error(`Unknown enemy type: ${enemyType}`);

        Object.assign(this,
            template,
            {
                tile: {
                    frame0: { ...template.tile.frame0 },
                    ...(template.tile.frame1 ? { frame1: { ...template.tile.frame1 } } : {})
                },
                visible: false
            },
            options,
            { type: ObjectType.ENEMY, enemyType, x, y }
        );
        this.initialHealth = this.health;
    }
}
//-----------------------------------------------------------------------------
const EnemyType = Object.freeze({
    BLUE_SLIME: "blue_slime",
    GREEN_SLIME: "green_slime",
    GOBLIN: "goblin",
    BLACK_GOBLIN: "black_goblin",
    GOBLIN_GUARD: "goblin_guard",
    GIANT_SPIDER: "giant_spider",
    GIANT_SPIDER_QUEEN: "spider_queen"
});

const EnemyTemplates = Object.freeze({

//-----------------------------------------------------------------------------
[EnemyType.BLUE_SLIME]: Object.freeze({
    name: "Blue Slime",
    tile: {
        frame0: { gfx: "3c72f9fdfd7d7ffe", fgc: "#00ffff" }
    },
    health: 1,
    gold: 2,
    attacks: [
        { name: "Splash", damage: [1, 3] }
    ]
}),
//-----------------------------------------------------------------------------
[EnemyType.GREEN_SLIME]: Object.freeze({
    name: "Green Slime",
    tile: {
        frame0: { gfx: "3c72f9fdfd7d7ffe", fgc: "#00ff00" }
    },
    health: 2,
    gold: 5,
    attacks: [
        { name: "Acid Splash", damage: [2, 4] }
    ]
}),
//-----------------------------------------------------------------------------
[EnemyType.GIANT_SPIDER]: Object.freeze({
    name: "Giant Spider",
    tile: {
        frame0: { gfx: "42a5187ebd182400", fgc: "#000000" }
    },
    health: 5,
    gold: 10,
    attacks: [
        { name: "Bite", damage: [4, 7] },
        { name: "Silk Web", damage: [1, 3] }
    ]
}),
//-----------------------------------------------------------------------------
[EnemyType.GIANT_SPIDER_QUEEN]: Object.freeze({
    name: "Giant Spider Queen",
    tile: {
        frame0: { gfx: "42a5187ebd182400", fgc: "#400000" }
    },
    health: 20,
    gold: 50,
    attacks: [
        { name: "Venom Bite", damage: [15, 25] },
        { name: "Queen Spider's Embrace", damage: [25, 30] }
    ]
}),
//-----------------------------------------------------------------------------
[EnemyType.GOBLIN]: Object.freeze({
    name: "Goblin",
    tile: {
        frame0: { gfx: "3e7d54fe92ba2844", fgc: "#008346" }
    },
    health: 5,
    gold: 10,
    attacks: [
        { name: "Goblin Punch", damage: [3, 5] },
        { name: "Goblin Kick", damage: [4, 6] }
    ]
}),
//-----------------------------------------------------------------------------
[EnemyType.BLACK_GOBLIN]: Object.freeze({
    name: "Black Goblin",
    tile: {
        frame0: { gfx: "3e7d54fe92ba2844", fgc: "#5d30c7" }
    },
    health: 7,
    gold: 12,
    attacks: [
        { name: "Goblin Punch", damage: [5, 7] },
        { name: "Knife Slash", damage: [8, 10] }
    ]
}),
//-----------------------------------------------------------------------------
[EnemyType.GOBLIN_GUARD]: Object.freeze({
    name: "Goblin Guard",
    tile: {
        frame0: { gfx: "3e7d54fe92ba2844", fgc: "#e42f2f" }
    },
    health: 10,
    gold: 15,
    attacks: [
        { name: "Goblin Punch", damage: [7, 9] },
        { name: "Dagger Stab", damage: [10, 15] }
    ],
    onDefeated: function() {
        game.enemyDropItem(this, ItemType.SILVER_KEY);
    }
}),
//-----------------------------------------------------------------------------

});
