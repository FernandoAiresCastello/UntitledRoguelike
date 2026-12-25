class Battle {

    actionMessageDelay = 30;

    async engageEnemy(enemy) {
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

    async doPlayerTurn(enemy) {
        const dealtDamage = this.calculateDamageToEnemy();
        await ui.say(`You attack ${enemy.name} with ${player.weapon.name}!`, this.actionMessageDelay);
        if (dealtDamage > 0) {
            await ui.say(`You deal ${dealtDamage} damage.`, this.actionMessageDelay);
            enemy.health -= dealtDamage;
            if (enemy.health <= 0) {
                await this.onEnemyDefeated(enemy);
            }
        } else {
            await ui.say(`No damage dealt.`, this.actionMessageDelay);
        }
    }

    async onEnemyDefeated(enemy) {
        await ui.say(enemy.defeatMessage);
        await ui.say(`You have defeated ${enemy.name}!`);
        if (!game.removeObjectFromRoom(player.currentRoom, enemy)) {
            await ui.say(`${enemy.name} is no longer in this room.`);
            return;
        }

        if (enemy.gold) {
            player.earnGold(enemy.gold);
            await ui.say(`You've earned ${enemy.gold} gold!`);
        }

        if (typeof enemy.onDefeated === "function")
            await enemy.onDefeated();
    }

    async doEnemyTurn(enemy) {
        const attack = this.getRandomEnemyAttack(enemy);
        await ui.say(attack.description, this.actionMessageDelay);
        const receivedDamage = util.randomRange(attack.damage[0], attack.damage[1]);
        if (receivedDamage > 0) {
            player.health = Math.max(0, player.health - receivedDamage);
            ui.updateStatus(player);
            await ui.say(`You receive ${receivedDamage} damage.`, this.actionMessageDelay);
            if (player.health <= 0) {
                await this.onPlayerDefeated(enemy);
            }
        } else {
            await ui.say(`No damage received.`, this.actionMessageDelay);
        }
    }

    async onPlayerDefeated(enemy) {
        await ui.say(`You have been slain by ${enemy.name}...`);
        await util.pause(5000);
        player.die();
    }

    calculateDamageToEnemy() {
        const min = player.weapon.damage[0];
        const max = player.weapon.damage[1];
        return util.randomRange(min, max);
    }

    getRandomEnemyAttack(enemy) {
        if (!Array.isArray(enemy.attacks) || enemy.attacks.length === 0) {
            throw new Error(`${enemy.name} has no attacks configured.`);
        }

        const attackIndex = util.randomRange(0, enemy.attacks.length - 1);
        return enemy.attacks[attackIndex];
    }
}
