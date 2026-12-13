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

![Captura 1](capturas/seccion2/captura1.jpg)

Búsqueda antes y después de crear el índice:

![Captura 2](capturas/seccion2/captura2.jpg)

Índice creado sobre `paciente.id`:

![Captura 3](capturas/seccion2/captura3.png)

## Sección III del examen: Resuelve el caso de replicación en MongoDB

### Levantar los tres nodos

```bash
docker compose -f docker-compose-replica.yml up -d
```

### Iniciar el replica set

```bash
docker exec -i mongo1 mongosh --quiet < scripts/replica-init.js
```

### Ver el estado

```bash
docker exec mongo1 mongosh --quiet --eval 'rs.status().members.map(m => ({ name: m.name, state: m.stateStr }))'
```

### Guardar recetas en el primario

```bash
docker exec -i mongo1 mongosh --quiet "mongodb://mongo1,mongo2,mongo3/?replicaSet=rs0" farmabajio < scripts/replica-data.js
```

### Interfaces web

- Prometheus: http://localhost:9090
- Grafana: http://localhost:3030 (admin / admin)

### Apagar los nodos

```bash
docker compose -f docker-compose-replica.yml down
```

## Capturas de la Sección III

Estado inicial: `mongo2` primario y `mongo1`/`mongo3` secundarios.

![Estado inicial](capturas/seccion3/s3-inicial.png)

Las 3 recetas están en los tres nodos.

![Replicación](capturas/seccion3/s3-replicacion.png)

Al apagar `mongo2`, `mongo1` toma el mando en 10 s.

![Failover](capturas/seccion3/s3-failover.png)

Al reiniciar `mongo2`, vuelve como secundario.

![Recuperación](capturas/seccion3/s3-recuperacion.png)

## Sección IV del examen: Resuelve el caso de sharding en MongoDB

### Levantar el clúster

```bash
docker compose -f docker-compose-sharding.yml up -d
```

### Inicializar los replica sets

```bash
docker exec cfg mongosh --quiet --eval 'rs.initiate({_id:"cfg",members:[{_id:0,host:"cfg:27017"}]})'
docker exec shard1 mongosh --quiet --eval 'rs.initiate({_id:"shard1",members:[{_id:0,host:"shard1:27017"}]})'
docker exec shard2 mongosh --quiet --eval 'rs.initiate({_id:"shard2",members:[{_id:0,host:"shard2:27017"}]})'
```

### Registrar los shards y repartir ventas

```bash
docker exec -i mongos mongosh --quiet < scripts/sharding-init.js
docker exec -i mongos mongosh --quiet < scripts/sharding-data.js
```

### Ver la distribución

```bash
docker exec mongos mongosh --quiet farmabajio --eval 'db.ventas.getShardDistribution()'
```

### Apagar el clúster

```bash
docker compose -f docker-compose-sharding.yml down
```

## Capturas de la Sección IV

El clúster reconoce los dos shards.

![Shards](capturas/seccion4/cluster.png)

Total y documentos por shard.

![Distribución](capturas/seccion4/distribucion.png)

Consulta por folio y consulta por sucursal.

![Consultas](capturas/seccion4/consultas.png)
