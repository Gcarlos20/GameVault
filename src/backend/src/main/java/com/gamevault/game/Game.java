package com.gamevault.game;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class Game {
    private Long id;

    @NotBlank
    private String title;

    @NotBlank
    private String genre;

    @Min(0)
    @Max(5)
    private double rating;

    @Min(0)
    @Max(100)
    private int progress;

    @NotNull
    private GameStatus status;

    private boolean favorite;

    public Game() {
    }

    public Game(Long id, String title, String genre, double rating, int progress, GameStatus status, boolean favorite) {
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.rating = rating;
        this.progress = progress;
        this.status = status;
        this.favorite = favorite;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }

    public int getProgress() {
        return progress;
    }

    public void setProgress(int progress) {
        this.progress = progress;
    }

    public GameStatus getStatus() {
        return status;
    }

    public void setStatus(GameStatus status) {
        this.status = status;
    }

    public boolean isFavorite() {
        return favorite;
    }

    public void setFavorite(boolean favorite) {
        this.favorite = favorite;
    }
}
