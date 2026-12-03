# Products API

API REST para administrar productos. Proyecto de práctica para desplegar un backend Dockerizado en AWS EC2.

## Stack

- Node.js 22
- Express
- PostgreSQL 16
- Sequelize
- Docker y Docker Compose

## Requisitos

- Docker
- Docker Compose v2

## Ejecutar localmente

1. Clona el repositorio.
2. Opcionalmente copia `.env.example` a `.env` y cambia `DB_PASSWORD`.
3. Ejecuta:

```bash
docker compose up --build -d
```

4. Consulta los logs:

```bash
docker compose logs -f api
```

5. Prueba el health check:

```bash
curl http://localhost:3000/api/health
```

La API queda disponible en `http://localhost:3000`.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | Estado de API y base de datos |
| POST | `/api/products` | Crear producto |
| GET | `/api/products` | Listar productos |
| GET | `/api/products/:id` | Consultar producto |
| PUT | `/api/products/:id` | Actualizar producto |
| DELETE | `/api/products/:id` | Eliminar producto |

### Crear producto

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop Lenovo","description":"Laptop para desarrollo","price":2500000,"stock":10}'
```

### Listar productos

```bash
curl http://localhost:3000/api/products
```

### Consultar por ID

```bash
curl http://localhost:3000/api/products/1
```

### Actualizar

```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price":2300000,"stock":8}'
```

### Eliminar

```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Detener y limpiar

Detener contenedores:

```bash
docker compose down
```

Eliminar también los datos de PostgreSQL:

```bash
docker compose down -v
```

**Advertencia:** `down -v` elimina el volumen y, por tanto, los datos almacenados.

## Preparación para AWS EC2

- Publica este repositorio en GitHub.
- En el Security Group de EC2 permite SSH (22) desde tu IP.
- Para probar la API desde internet, permite TCP 3000 desde tu IP. Para una práctica temporal puedes usar `0.0.0.0/0`, pero restringe el acceso cuando termines.
- No abras el puerto 5432: PostgreSQL solo necesita ser accesible desde la red interna de Docker.
- En EC2 clona el repositorio y ejecuta `docker compose up --build -d`.
- Prueba `http://IP_PUBLICA_EC2:3000/api/health`.

## Nota de seguridad

Este proyecto es educativo. Antes de usarlo en producción, configura secretos fuertes, validación de entrada más estricta, autenticación, HTTPS, migraciones y una estrategia de copias de seguridad. No publiques credenciales reales en GitHub.
