package com.gamevault.game;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/summary")
@CrossOrigin(origins = "*")
public class SummaryController {
    private final GameService gameService;

    public SummaryController(GameService gameService) {
        this.gameService = gameService;
    }

    @GetMapping
    public Summary getSummary() {
        List<Game> games = gameService.snapshot();
        int total = games.size();
        int completed = (int) games.stream().filter(game -> game.getStatus() == GameStatus.COMPLETED).count();
        int favorites = (int) games.stream().filter(Game::isFavorite).count();
        int averageProgress = total == 0
                ? 0
                : (int) Math.round(games.stream().mapToInt(Game::getProgress).average().orElse(0));

        return new Summary(total, completed, favorites, averageProgress);
    }
}
