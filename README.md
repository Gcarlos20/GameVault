# GameVault

GameVault es una biblioteca personal de videojuegos con dashboard, filtros, busqueda,
estadisticas, favoritos y registro de progreso.

## Frontend

Abre este archivo en el navegador:

`text
src/Frontend/utils/Dashboard.html
```

La interfaz funciona sin servidor y guarda los cambios en `localStorage`.

## Backend

La API esta en `src/backend` y expone:

text
GET    /api/games
GET    /api/games/{id}
POST   /api/games
PUT    /api/games/{id}
DELETE /api/games/{id}
GET    /api/summary
```

Para ejecutarla con Maven:

```bash
cd src/backend
mvn spring-boot:run
```

La API queda disponible en:

```text
http://localhost:8080
```

## Datos

El backend usa almacenamiento en memoria con datos iniciales. El frontend usa
`localStorage`, asi que puede probarse sin depender de la API PROYECTO
impulsado por la IA aplicado a conocimientos base.
