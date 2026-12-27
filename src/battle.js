class Battle {

    actionMessageDelay = ui.defaultSayDelay;
    enemyStrikesFirstRate = 20;
    playerMissRate = 15;
    enemyMissRate = 15;

    async engageEnemy(enemy) {
        if (enemy.defeated)
            return;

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
            await ui.sayColor("You missed.", ui.messageColors.gray, this.actionMessageDelay);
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
            await ui.sayColor(`No damage dealt.`, ui.messageColors.gray, this.actionMessageDelay);
        }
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
            await ui.sayColor(`${enemy.name} missed.`, ui.messageColors.gray, this.actionMessageDelay);
            return;
        }

        const receivedDamage = util.randomRange(attack.damage[0], attack.damage[1]);
        if (receivedDamage > 0) {
            await ui.sayColor(`You receive ${receivedDamage} damage.`, ui.messageColors.red, this.actionMessageDelay);
            if (player.health <= receivedDamage)
                await ui.sayColor(`You have been slain by ${enemy.name}!`, ui.messageColors.red);
            await player.receiveDamage(receivedDamage);
        } else {
            await ui.sayColor(`No damage received.`, ui.messageColors.gray, this.actionMessageDelay);
        }
    }

    async onEnemyDefeated(enemy) {
        
        enemy.defeated = true;
        enemy.visible = false;
        player.enemiesDefeated++;

        if (enemy.defeatMessage) {
            await ui.say(enemy.defeatMessage);
        } else {
            await ui.say(`${enemy.name} is defeated!`);
        }

        if (enemy.gold) {
            player.earnGold(enemy.gold);
            await ui.sayColor(`You've earned ${enemy.gold} gold!`, ui.messageColors.yellow);
        }

        if (typeof enemy.onDefeated === "function")
            await enemy.onDefeated();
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
