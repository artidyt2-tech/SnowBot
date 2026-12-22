# Cómo contribuir a SnowBot

¡Gracias por tu interés en contribuir a SnowBot! Esta guía explica cómo preparar el entorno local, qué convenciones sigue el proyecto y qué esperamos de las solicitudes de cambios.

## Formas de contribuir

- Corregir errores y mejorar la estabilidad.
- Crear comandos o mejorar funciones existentes.
- Actualizar la documentación.

Antes de empezar una función grande, abre una incidencia o coméntala en el [servidor de soporte](https://discord.gg/8kJBYhTGW9) para acordar el alcance y evitar trabajo duplicado.

## Primeros pasos

### Requisitos

- **Node.js 20 o superior** (Docker y CI utilizan Node 20).
- **PostgreSQL** (recomendado para desarrollo; el bot puede usar almacenamiento en memoria si PostgreSQL no está disponible).
- Una **aplicación de bot de Discord** con las intenciones indicadas en [README.md](README.md#intenciones-necesarias-del-bot).

### Configuración local

1. Crea un fork y clona el repositorio.
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Copia el archivo de entorno y configúralo:
   ```bash
   cp .env.example .env
   ```
   Como mínimo, configura `DISCORD_TOKEN`, `CLIENT_ID` y `GUILD_ID` para trabajar con un solo servidor. Consulta [README.md](README.md#instalación-manual) para ver todas las opciones.
4. Verifica la base de datos (si usas PostgreSQL):
   ```bash
   npm run migrate:check
   ```
5. Inicia el bot:
   ```bash
   npm start
   ```

Para configurar el proyecto con Docker, consulta [README.md](README.md#despliegue-con-docker-recomendado).

## Flujo de desarrollo

1. **Crea un fork** y abre una rama a partir de `main`.
2. **Haz cambios acotados:** procura incluir un solo cambio lógico por solicitud de incorporación.
3. **Abre una solicitud de incorporación** con una descripción clara de qué cambió y por qué.

Usa nombres de rama descriptivos, por ejemplo:

- `fix/actualizacion-panel-tickets`
- `feat/filtro-tienda-economia`
- `docs/guia-contribuciones`

## Base de datos y migraciones

SnowBot utiliza PostgreSQL como almacenamiento principal. Si PostgreSQL no está disponible al iniciar, el bot puede funcionar en un **modo degradado con almacenamiento en memoria**. Ese modo no es adecuado para producción y no debería ser la única forma de probar cambios relacionados con la persistencia.

Comandos útiles:

| Comando | Función |
| --- | --- |
| `npm run migrate` | Aplica las migraciones. |
| `npm run migrate:check` | Comprueba que la versión del esquema coincida con la esperada. |
| `npm run migrate:status` | Muestra el estado actual de las migraciones. |

Si tu cambio modifica el esquema de la base de datos, actualiza la versión esperada en `.env.example` (`SCHEMA_VERSION`, `SCHEMA_VERSION_LABEL`) y comprueba que `npm run migrate:check` termine correctamente.

Cuando sea posible, prueba las funciones que leen o escriben datos del servidor tanto con PostgreSQL como con el almacenamiento alternativo en memoria.

## Guías de código

- **Respeta el estilo existente:** módulos ES (`import`/`export`), `async/await` y las convenciones de los archivos cercanos.
- **Maneja los errores con cuidado:** captura fallos, registra suficiente contexto y muestra mensajes claros mediante embeds cuando corresponda.
- **No rompas el aislamiento entre servidores:** los datos y ajustes específicos deben seguir asociados a cada servidor (`guild:{guildId}:...`, `interaction.guildId`).
- **Mantén los cambios pequeños:** amplía las utilidades y servicios existentes antes de duplicar lógica.
- **Documenta lo que ve el usuario:** actualiza README.md cuando cambien los pasos de instalación o la configuración; añade las variables nuevas a `.env.example`.

Actualmente el repositorio no tiene una configuración de ESLint. La referencia principal es la consistencia con el código existente.

## Lista de revisión para solicitudes de cambios

Incluye en la descripción de tu solicitud:

- **Qué** cambió.
- **Por qué** hace falta el cambio.
- **Cómo probarlo** manualmente (comandos, configuración o variables de entorno necesarias).

## Reportar problemas

Al reportar un error, incluye:

- Pasos para reproducirlo.
- Resultado esperado y resultado real.
- Registros relevantes (`LOG_LEVEL=debug` puede ayudar en local).
- Si utilizas PostgreSQL o el almacenamiento alternativo en memoria.
- La versión del bot o el hash del commit, si los conoces.

## Licencia

Al contribuir, aceptas que tus contribuciones se distribuyan bajo la misma [licencia MIT](LICENSE) que cubre el proyecto.
