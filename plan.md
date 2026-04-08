Crea un proyecto FastAPI con Pydantic y SQLAlchemy usando `uv init` dentro del folder `apps/api`.

Crea los siguientes endpoints en la API:
- GET /tasks
- POST /tasks
- GET /tasks/{id}
- PUT /tasks/{id}
- DELETE /tasks/{id}

Todavia no lo conectas a una DB por ahora solo crea mock data para cada endpoint.


```mermaid
flowchart TD
    A[Cliente] -->|GET /tasks| B[API FastAPI<br>Devuelve lista de tareas (mock)]
    A -->|POST /tasks <br>(nueva tarea)| C[API FastAPI<br>Crea tarea (mock)]
    A -->|GET /tasks/{id}| D[API FastAPI<br>Devuelve tarea con id (mock)]
    A -->|PUT /tasks/{id}<br>(actualiza tarea)| E[API FastAPI<br>Actualiza tarea con id (mock)]
    A -->|DELETE /tasks/{id}| F[API FastAPI<br>Elimina tarea con id (mock)]

    B -.-> G[Mock Data]
    C -.-> G
    D -.-> G
    E -.-> G
    F -.-> G
```

Descripción:
- Todos los endpoints responden/actualizan información mock (simulada), todavía no conectada a la base de datos.
- Las flechas indican cómo el cliente se comunica con los distintos endpoints de la API, que usan datos simulados.