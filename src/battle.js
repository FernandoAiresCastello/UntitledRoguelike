class Battle {

    actionMessageDelay = 30;
    enemyStrikesFirstRate = 20;
    playerMissRate = 15;
    enemyMissRate = 15;

    async engageEnemy(enemy) {
        if (enemy.visible !== true) {
            enemy.visible = true;

            if (enemy.encounterMessage) {
                await ui.say(enemy.encounterMessage);
            } else {
                await ui.say(`${enemy.name} emerges!`);
            }

            if (util.randomChance(this.enemyStrikesFirstRate)) {
                await this.doEnemyTurn(enemy);
            }
            
        } else {
            await this.doPlayerTurn(enemy);
            if (enemy.health > 0) {
                await this.doEnemyTurn(enemy);
            }
        }
    }

    async doPlayerTurn(enemy) {
        await ui.say(`You attack ${enemy.name} with ${player.weapon.name}!`, this.actionMessageDelay);
        if (util.randomChance(this.playerMissRate)) {
            await ui.say("You missed.", this.actionMessageDelay);
            return;
        }

        const dealtDamage = this.calculateDamageToEnemy();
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
        if (enemy.defeatMessage) {
            await ui.say(enemy.defeatMessage);
        } else {
            await ui.say(`${enemy.name} is defeated!`);
        }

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

        if (attack.description) {
            await ui.say(attack.description, this.actionMessageDelay);
        } else if (attack.name) {
            await ui.say(`${enemy.name} attacks you with ${attack.name}!`, this.actionMessageDelay);
        } else {
            await ui.say(`${enemy.name} attacks you!`, this.actionMessageDelay);
        }

        if (util.randomChance(this.enemyMissRate)) {
            await ui.say(`${enemy.name} missed.`, this.actionMessageDelay);
            return;
        }

        const receivedDamage = util.randomRange(attack.damage[0], attack.damage[1]);
        if (receivedDamage > 0) {
            await ui.say(`You receive ${receivedDamage} damage.`, this.actionMessageDelay);
            if (player.health <= receivedDamage)
                await ui.say(`You have been slain by ${enemy.name}!`);
            await player.receiveDamage(receivedDamage);
        } else {
            await ui.say(`No damage received.`, this.actionMessageDelay);
        }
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
