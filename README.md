Oscar de Jesus Guillen Ibarra ISC 346148 7 C UNIVERSIDAD AUTONOMA DE AGUASCALIENTES

## Sección II del examen: Recetas en MongoDB

Requiere Docker con Compose.

### Levantar la base

```bash
docker compose up -d
```

### Ejecutar las prácticas

```bash
docker exec -i fb-mongo mongosh --quiet < scripts/recetas.js
```

El script crea la colección `recetas` con validación, intenta guardar recetas incompletas, carga 10,000 registros y compara la búsqueda antes y después del índice.

### Tomar capturas

```bash
niri msg action screenshot-window
```

También se puede usar `niri msg action screenshot` para recortar un área. Las capturas se guardan en `~/Pictures/Screenshots`.

### Apagar la base

```bash
docker compose down
```

## Capturas

Validación de recetas incompletas, total de 10,000 registros y documento de ejemplo:

![Captura 1](capturas/captura1.jpg)

Búsqueda antes y después de crear el índice:

![Captura 2](capturas/captura2.jpg)

Índice creado sobre `paciente.id`:

![Captura 3](capturas/captura3.png)
