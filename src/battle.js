class Battle {

    engageEnemy = async function(enemy) {
        if (enemy.visible !== true) {
            enemy.visible = true;
            ui.say(enemy.encounterMessage);
        } else {
            await this.doPlayerTurn(enemy);
            if (enemy.health > 0) {
                await this.doEnemyTurn(enemy);
            }
        }
    }

    doPlayerTurn = async function(enemy) {
        const dealtDamage = this.calculateDamageToEnemy();
        await ui.say(`You attack ${enemy.name} with ${player.weapon.name}!`);
        if (dealtDamage > 0) {
            await ui.say(`You deal ${dealtDamage} damage to ${enemy.name}.`);
            enemy.health -= dealtDamage;
            if (enemy.health <= 0) {
                await this.onEnemyDefeated(enemy);
            }
        } else {
            await ui.say(`You missed!`);
        }
    }

    onEnemyDefeated = async function(enemy) {
        await ui.say(enemy.defeatMessage);
        await ui.say(`You have defeated ${enemy.name}!`);
        if (!removeObjectFromRoom(player.currentRoom, enemy)) {
            await ui.say(`${enemy.name} is no longer in this room.`);
            return;
        }

        if (enemy.gold) {
            player.grabGold(enemy.gold);
            await ui.say(`You've earned ${enemy.gold} gold!`);
        }

        if (typeof enemy.onDefeated === "function")
            await enemy.onDefeated();
    }

    doEnemyTurn = async function(enemy) {
        const attack = this.getRandomEnemyAttack(enemy);
        await ui.say(attack.description);
        const receivedDamage = util.randomRange(attack.damage[0], attack.damage[1]);
        if (receivedDamage > 0) {
            player.health = Math.max(0, player.health - receivedDamage);
            ui.updateStatus(player);
            await ui.say(`You receive ${receivedDamage} damage.`);
        } else {
            await ui.say(`${enemy.name} missed!`);
        }
    }

    calculateDamageToEnemy = function() {
        const min = player.weapon.damage[0];
        const max = player.weapon.damage[1];
        return util.randomRange(min, max);
    }

    getRandomEnemyAttack = function(enemy) {
        if (!Array.isArray(enemy.attacks) || enemy.attacks.length === 0) {
            throw new Error(`${enemy.name} has no attacks configured.`);
        }

        const attackIndex = util.randomRange(0, enemy.attacks.length - 1);
        return enemy.attacks[attackIndex];
    }
}
