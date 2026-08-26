package com.gamevault.game;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

@Service
public class GameService {
    private final Map<Long, Game> games = new ConcurrentHashMap<>();
    private final AtomicLong sequence = new AtomicLong();

    public GameService() {
        save(new Game(null, "Red Dead Redemption 2", "Accion / Aventura", 4.9, 70, GameStatus.PLAYING, true));
        save(new Game(null, "Elden Ring", "RPG", 4.9, 100, GameStatus.COMPLETED, true));
        save(new Game(null, "Cyberpunk 2077", "RPG", 4.7, 45, GameStatus.PLAYING, false));
        save(new Game(null, "Hollow Knight", "Metroidvania", 4.8, 20, GameStatus.BACKLOG, true));
    }

    public List<Game> findAll(Optional<String> query, Optional<GameStatus> status, Optional<Boolean> favorite) {
        String normalizedQuery = query.map(String::trim).map(String::toLowerCase).orElse("");

        return games.values().stream()
                .filter(game -> normalizedQuery.isBlank()
                        || game.getTitle().toLowerCase().contains(normalizedQuery)
                        || game.getGenre().toLowerCase().contains(normalizedQuery))
                .filter(game -> status.map(value -> game.getStatus() == value).orElse(true))
                .filter(game -> favorite.map(value -> game.isFavorite() == value).orElse(true))
                .sorted(Comparator.comparing(Game::getTitle))
                .toList();
    }

    public Optional<Game> findById(Long id) {
        return Optional.ofNullable(games.get(id));
    }

    public Game save(Game game) {
        long id = game.getId() == null ? sequence.incrementAndGet() : game.getId();
        game.setId(id);
        games.put(id, game);
        return game;
    }

    public Optional<Game> update(Long id, Game game) {
        if (!games.containsKey(id)) {
            return Optional.empty();
        }
        game.setId(id);
        games.put(id, game);
        return Optional.of(game);
    }

    public boolean delete(Long id) {
        return games.remove(id) != null;
    }

    public List<Game> snapshot() {
        return new ArrayList<>(games.values());
    }
}
