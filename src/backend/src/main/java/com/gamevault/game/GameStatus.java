package com.gamevault.game;

public enum GameStatus {
    PLAYING("Jugando"),
    COMPLETED("Completado"),
    BACKLOG("Pendiente");

    private final String label;

    GameStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
