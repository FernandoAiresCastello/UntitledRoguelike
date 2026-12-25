class Input {

    handleKeyDown = function(event) {
        if (event.key.startsWith("Arrow"))
            event.preventDefault();

        if (event.key === "Escape") {
            ui.focusDisplay();
            return;
        }

        if (ui.isSaying || game.roomTransition || util.isPaused)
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
            player.doAction();
        }
    }
}
