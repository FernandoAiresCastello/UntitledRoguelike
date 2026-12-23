class Input {

    handle = function(event) {
        if (event.key === "ArrowUp") {
            player.move(0, -1);
        } else if (event.key === "ArrowDown") {
            player.move(0, 1);
        } else if (event.key === "ArrowLeft") {
            player.move(-1, 0);
        } else if (event.key === "ArrowRight") {
            player.move(1, 0);
        }
    }
}
