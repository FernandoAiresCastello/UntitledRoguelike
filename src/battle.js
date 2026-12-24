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
                this.onEnemyDefeated(enemy);
            }
        } else {
            await ui.say(`You missed!`);
        }
    }

    onEnemyDefeated = async function(enemy) {
        await ui.say(`You have defeated ${enemy.name}!`);
        player.currentRoom.objects.splice(player.currentRoom.objects.indexOf(enemy), 1);
        player.gold += enemy.gold;
        await ui.say(`You found ${enemy.gold} gold!`);
    }

    doEnemyTurn = async function(enemy) {
        const receivedDamage = this.calculateDamageToPlayer();
        await ui.say(`${enemy.name} attacks you!`);
        if (receivedDamage > 0) {
            await ui.say(`You receive ${receivedDamage} damage.`);
        } else {
            await ui.say(`${enemy.name} missed!`);
        }
    }

    calculateDamageToEnemy = function() {
        const min = player.weapon.damage[0];
        const max = player.weapon.damage[1];
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    calculateDamageToPlayer = function() {
        return Math.floor(Math.random() * 10) + 1;
    }
}
