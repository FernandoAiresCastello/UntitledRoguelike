class Input {

    handleKeyDown = function(event) {
        if (event.key === "Escape") {
            ui.focusDisplay();
            ui.inputBox.value = "";
            return;
        }

        if (ui.isSaying || roomTransition || document.activeElement === ui.inputBox)
            return;

        if (event.key === "ArrowUp" || event.key === "w") {
            player.move(0, -1);
        } else if (event.key === "ArrowDown" || event.key === "s") {
            player.move(0, 1);
        } else if (event.key === "ArrowLeft" || event.key === "a") {
            player.move(-1, 0);
        } else if (event.key === "ArrowRight" || event.key === "d") {
            player.move(1, 0);
        } else if (event.key === "Enter") {
            ui.inputBox.focus();
        }
    }

    handleCommand = function(rawCommand) {
        const cmd = rawCommand.trim().toLowerCase();

        if (cmd === "take") {
            player.takeObject();
        } else if (cmd === "inventory" || cmd === "i") {
            player.showInventory();
        } else {
            ui.say("Unknown command");
        }
    }
}
