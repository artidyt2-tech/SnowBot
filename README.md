# SnowBot — Bot de Discord para comunidades

**SnowBot** es un bot modular de Discord pensado para mejorar la experiencia de tu servidor con herramientas de moderación, economía, utilidades, música, sistemas de comunidad y mucho más. Está construido con Discord.js v14 y PostgreSQL para ofrecer un funcionamiento estable y conservar los datos.

[![Servidor de soporte](https://img.shields.io/badge/-Servidor%20de%20soporte-%235865F2?logo=discord&logoColor=white&style=flat-square&logoWidth=20)](https://discord.gg/8kJBYhTGW9)
[![Discord.js](https://img.shields.io/npm/v/discord.js?style=flat-square&labelColor=%23202225&color=%23202225&logo=npm&logoColor=white&logoWidth=20)](https://www.npmjs.com/package/discord.js)
![PostgreSQL](https://img.shields.io/badge/-PostgreSQL-%23336791?logo=postgresql&logoColor=white&style=flat-square&logoWidth=20)

## Tabla de contenido

- [Funciones](#funciones)
- [Instalación rápida](#instalación-rápida)
- [Instalación manual](#instalación-manual)
- [Intenciones necesarias del bot](#intenciones-necesarias-del-bot)
- [Contribuciones](CONTRIBUTING.md)

## Funciones

SnowBot incluye herramientas para administrar servidores de Discord y mantener activa a la comunidad:

<table>
<tr>
<td width="50%" valign="top">

### Moderación y administración
- **Acciones masivas:** herramientas para expulsar o banear a varias personas.
- **Notas de usuario:** conserva registros de moderación.
- **Gestión de casos:** consulta y da seguimiento a las acciones del equipo.

### Economía
- **Tienda e inventario:** compra y administra artículos.
- **Apuestas:** arriesga tu dinero por recompensas.
- **Transferencias:** envía dinero a otros usuarios.

### Diversión
- **Datos aleatorios:** descubre algo nuevo.
- **Carteles de búsqueda:** crea imágenes divertidas.
- **Texto invertido:** invierte cualquier texto.

### Sistema de tickets
- **Asignación y prioridad:** herramientas para el equipo de soporte.
- **Límites de tickets:** evita el spam.
- **Transcripciones:** conserva el historial de los tickets.

### Estadísticas del servidor
- **Contador de miembros:** muestra la cantidad actual de miembros.
- **Contadores de voz:** registra estadísticas mediante canales de voz.
- **Actualizaciones dinámicas:** mantiene los contadores al día.

### Roles por reacción
- **Asignación de roles:** permite que los miembros elijan sus propios roles.
- **Selección con emojis:** asigna roles mediante reacciones.
- **Varios roles:** ofrece distintas opciones en un mismo panel.

</td>
<td width="50%" valign="top">

### Niveles y XP
- **Seguimiento de XP:** otorga experiencia automáticamente por mensajes.
- **Roles por nivel:** asigna roles al alcanzar ciertos niveles.
- **Configuración personalizada:** ajusta el sistema a tu comunidad.

### Sorteos y eventos
- **Varios ganadores:** permite seleccionar a más de una persona.
- **Selección automática:** elige ganadores automáticamente.
- **Nuevo sorteo:** vuelve a seleccionar ganadores cuando sea necesario.

### Cumpleaños
- **Registro de cumpleaños:** evita olvidar fechas importantes.
- **Avisos automáticos:** celebra los cumpleaños de la comunidad.
- **Zonas horarias:** calcula las fechas de forma consistente.

### Herramientas
- **Reportes:** permite enviar problemas al equipo.
- **Listas de tareas:** organiza pendientes personales o compartidos.
- **Primer mensaje:** salta al primer mensaje de un canal.

### Bienvenidas y despedidas
- **Mensajes de bienvenida:** recibe a los nuevos miembros.
- **Roles automáticos:** asigna roles al entrar.
- **Mensajes personalizados:** usa mensajes y embeds configurables.

### Música
- **Modo 24/7:** mantén la música activa.
- **Controles con botones:** administra la reproducción desde Discord.
- **Varias plataformas:** admite Spotify, Deezer, YouTube y Apple Music.

</td>
</tr>
</table>

## Instalación rápida

### Tutorial en video

Para ver una guía de instalación paso a paso, visita el [canal de tutoriales](https://www.youtube.com/@TouchDisc).

### Despliegue con Docker (recomendado)

SnowBot está preparado para ejecutarse en contenedores.

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/artidyt2-tech/SnowBot.git
   cd SnowBot
   ```

2. **Configura las variables de entorno:**
   ```bash
   cp .env.example .env
   ```
   Como mínimo, configura `DISCORD_TOKEN`, `CLIENT_ID` y `GUILD_ID`. Docker Compose también lee `POSTGRES_USER`, `POSTGRES_PASSWORD` y `POSTGRES_DB` desde `.env` (valores predeterminados: `titanbot`, `password` y `titanbot`).

3. **Construye e inicia los contenedores:**
   ```bash
   docker compose up -d --build
   ```

4. **Comprueba el estado:**
   ```bash
   docker compose ps
   curl http://localhost:3000/health
   ```

Esto inicia el bot y PostgreSQL. El archivo de Compose configura `POSTGRES_SSL=false` y `AUTO_MIGRATE=true` para la base de datos incluida. De forma predeterminada, el sistema de música usa nodos públicos Lavalink v4 definidos en `lavalink/nodes.json`.

### Música

El sistema de música utiliza [Lavalink v4](https://github.com/lavalink-devs/Lavalink) mediante [Riffy](https://github.com/riffy-rb/riffy), de forma similar a [Musicify](https://github.com/codebymitch/Musicify).

1. De forma predeterminada, el bot carga varios nodos públicos v4 con SSL desde [`lavalink/nodes.json`](lavalink/nodes.json), obtenidos de [lavalink.darrennathanael.com](https://lavalink.darrennathanael.com/SSL/Lavalink-SSL/). Edita ese archivo para añadir o quitar nodos.
2. Para alojar Lavalink por tu cuenta, ejecuta `docker compose --profile local-lavalink up -d` y configura las variables de un solo nodo en `.env`:
   ```env
   LAVALINK_HOST=lavalink
   LAVALINK_PORT=2333
   LAVALINK_PASSWORD=youshallnotpass
   LAVALINK_SECURE=false
   ```
   Quita o cambia el nombre de `lavalink/nodes.json` para que el bot utilice esas variables de entorno.
3. Puedes definir los nodos directamente mediante `LAVALINK_NODES` (arreglo JSON) o indicar otro archivo con `LAVALINK_NODES_FILE`.
4. Usa `/play <canción>` desde un canal de voz o `/join` para conectarte sin reproducir nada. Atajos con prefijo: `join`, `np`, `leave`, `pause`, `resume`, `skip`, `stop`, `volume <0-100>` o `music <subcomando>`. Usa `/nowplaying` y `/queue` para consultar el estado, y `/music` para repetir, mezclar, adelantar y usar otros controles.

### GitHub Container Registry

La imagen publicada en GitHub Container Registry pertenece al proyecto original TitanBot. Para esta adaptación de SnowBot, lo recomendable es construir tu propia imagen desde este repositorio:

```bash
docker compose up -d --build
```

## Instalación manual

### Requisitos previos

- Node.js 20.10.0 o superior.
- Un servidor PostgreSQL (recomendado) o el almacenamiento alternativo en memoria.
- Una aplicación de bot de Discord con las intenciones adecuadas.

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/artidyt2-tech/SnowBot.git
   cd SnowBot
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno:**
   ```bash
   cp .env.example .env
   ```
   Edita `.env` con tu configuración. Solo necesitas configurar las variables indicadas a continuación; puedes dejar las demás con sus valores predeterminados:
   ```env
   # Configuración del bot de Discord
   DISCORD_TOKEN=your_discord_bot_token_here
   CLIENT_ID=your_discord_client_id_here
   GUILD_ID=your_discord_guild_id_here

   # Configuración de PostgreSQL (base de datos principal)
   POSTGRES_URL=postgresql://postgres:yourpassword@localhost:5432/titanbot
   POSTGRES_HOST=localhost
   POSTGRES_PORT=5432
   POSTGRES_DB=titanbot
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=yourpassword
   ```

   **Recomendaciones para producción:**
   - Usa `NODE_ENV=production`.
   - Configura `LOG_LEVEL=warn` para mantener limpia la consola (errores importantes y estado de inicio).
   - Usa `LOG_LEVEL=info` si necesitas registros operativos más detallados.
   - Si el puerto configurado en `PORT` ya está ocupado, SnowBot intentará usar los siguientes puertos disponibles.

   **Referencia de variables de entorno:**
   - `NODE_ENV`: `development`, `production` o `test` (cualquier valor distinto de `production` se considera un entorno no productivo).
   - `LOG_LEVEL`: `error`, `warn`, `info`, `http`, `verbose`, `debug` o `silly`.
   - Alias aceptados para `LOG_LEVEL`: `warns`, `warning` y `warnings` se interpretan como `warn`.

   Ejemplo de `.env` recomendado para producción:
   ```env
   NODE_ENV=production
   LOG_LEVEL=warn
   WEB_HOST=0.0.0.0
   PORT=3000
   PORT_RETRY_ATTEMPTS=5
   ```
   Así tendrás mensajes claros sobre el inicio y el estado del bot, sin llenar la consola de información técnica. Si el puerto `3000` está ocupado, el bot intentará usar automáticamente el siguiente puerto disponible, hasta el límite de `PORT_RETRY_ATTEMPTS`.

### Varios servidores

Los comandos de barra se registran **globalmente** al iniciar (mediante `CLIENT_ID`), por lo que el bot funciona en todos los servidores a los que lo invites. `GUILD_ID` se conserva en el archivo `.env` del tutorial, pero no se utiliza para registrar los comandos.

Ten en cuenta lo siguiente:
- Los comandos globales pueden tardar hasta aproximadamente una hora en aparecer después del primer despliegue.
- Cada servidor mantiene sus propios datos y configuraciones: economía, tickets, niveles, paneles, advertencias, etc. Las claves se aíslan mediante `guild:{guildId}:...`.
- En el [Portal de desarrolladores de Discord](https://discord.com/developers/applications), asegúrate de que el bot no esté limitado a un solo servidor si quieres invitarlo a otros.
- Genera el enlace de invitación OAuth2 desde el Portal de desarrolladores de Discord (OAuth2 → URL Generator) con los permisos `bot` y `applications.commands`.

4. **Configura PostgreSQL** (opcional, pero recomendado):
   ```bash
   # Crea la base de datos y el usuario
   createdb titanbot
   createuser titanbot
   psql -c "ALTER USER titanbot PASSWORD 'yourpassword';"
   psql -c "GRANT ALL PRIVILEGES ON DATABASE titanbot TO titanbot;"
   ```

5. **Verifica la configuración de la base de datos:**
   ```bash
   npm run migrate:check
   ```

6. **Inicia el bot:**
   ```bash
   npm start
   ```

> **Migraciones de base de datos:** las tablas del esquema y las migraciones de claves heredadas se ejecutan automáticamente al iniciar. Por eso, plataformas administradas como Railway no necesitan un paso manual de migración: basta con desplegar o reiniciar. Para desactivar las migraciones automáticas, configura `AUTO_MIGRATE=false`. También puedes ejecutar manualmente una migración de claves con `node scripts/migrate-keys.js --dry-run` (vista previa) o `node scripts/migrate-keys.js`.

## Intenciones necesarias del bot

SnowBot necesita las siguientes intenciones de Discord:
- **Guilds** (servidores)
- **Guild Messages** (mensajes de servidor)
- **Message Content** (contenido de mensajes)
- **Guild Members** (miembros del servidor)
- **Guild Message Reactions** (reacciones a mensajes)
- **Guild Voice States** (estados de voz)
- **Direct Messages** (mensajes directos)
- **Bot**
- **Applications.commands** (comandos de aplicaciones)

### Permisos necesarios

- Ver canales
- Enviar mensajes
- Insertar enlaces y embeds
- Adjuntar archivos
- Leer el historial de mensajes
- Administrar mensajes
- Administrar canales
- Administrar roles
- Expulsar miembros
- Banear miembros
- Moderar miembros
- Conectarse a canales de voz

## Licencia

SnowBot se distribuye bajo la licencia MIT. Consulta [LICENSE](LICENSE) para ver los términos.

## Gracias

¡Gracias por usar SnowBot en tu servidor de Discord! El proyecto puede ampliarse y adaptarse a las necesidades de cada comunidad.

*Última actualización de la documentación original: mayo de 2026.*
