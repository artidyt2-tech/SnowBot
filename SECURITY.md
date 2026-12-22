# Política de seguridad — SnowBot

La seguridad es importante. Si descubres una vulnerabilidad, sigue las indicaciones de esta política para que podamos evaluarla y atenderla de forma segura.

## Resumen y responsabilidad del alojamiento

SnowBot se distribuye como software de código abierto para que cada persona lo aloje por su cuenta. Las personas mantenedoras no operan las instancias autoalojadas ni tienen acceso a los datos o configuraciones de implementaciones de terceros. Quien aloja una instancia es responsable de protegerla y mantenerla. Esta política explica cómo reportar vulnerabilidades del código del proyecto y qué deben tener en cuenta quienes detecten problemas en su propia implementación.

## Reportar una vulnerabilidad (método preferido)

- **Canal preferido:** abre un aviso privado de seguridad de GitHub para este repositorio.
- Si no puedes usar los avisos de GitHub, utiliza el canal privado de soporte del proyecto.
- **No** abras una incidencia pública con detalles que permitan explotar la vulnerabilidad.

Si encontraste un problema en una instancia autoalojada que parece deberse a una mala configuración, contacta primero a la persona que opera esa instancia o al proveedor de alojamiento. Si crees que el problema se debe a una vulnerabilidad en el código de SnowBot, sigue los pasos anteriores e indica si el hallazgo proviene de una implementación autoalojada.

## Plazos de respuesta esperados

- Confirmación de recepción: en un plazo de 72 horas.
- Evaluación inicial y estimación de gravedad: en un plazo de 7 días.
- Plan de corrección o mitigación:
  - Crítica: se buscará publicar una corrección o mitigación en un plazo de 7 a 14 días.
  - Alta: se buscará resolverla en un plazo de 30 días.
  - Media o baja: se atenderá en una versión futura y se comunicará en un plazo de 90 días.
- Divulgación pública: se coordinará con quien reportó el problema y normalmente se publicará un aviso después de lanzar una corrección, o en un plazo máximo de 90 días si sigue sin resolverse (salvo que se solicite otra cosa).

## Reglas para pruebas seguras

- Prueba únicamente servicios que te pertenezcan o para los que tengas autorización explícita.
- No extraigas, destruyas ni modifiques datos de usuarios.
- No intentes escalar privilegios para acceder a tokens de Discord, mensajes privados u otro contenido personal.
- Proporciona una prueba de concepto mínima y segura que permita reproducir el problema. Oculta los datos sensibles (tokens e información personal).
- Si la vulnerabilidad requiere pruebas intrusivas, contacta primero al equipo para acordar un plan.

## Qué incluir en el reporte

- Componente afectado (por ejemplo, migración de base de datos, analizador de comandos u OAuth).
- Pasos claros y mínimos para reproducir el problema.
- Entorno: SHA del commit, etiqueta de versión, etiqueta de imagen Docker o versión.
- Indica si el problema se observó en una instancia autoalojada y, de ser así, incluye su configuración sin secretos.
- Prueba de concepto (script, solicitud HTTP, registros o capturas); elimina credenciales y secretos antes de compartirla.
- Impacto (exposición de datos, escalada de privilegios, ejecución remota de código, etc.).
- Mitigación sugerida, si la tienes.
- Datos de contacto para seguimiento.

## Incidentes en implementaciones autoalojadas

Si administras una instancia autoalojada de SnowBot y sufres un incidente de seguridad:
- Cambia de inmediato cualquier secreto expuesto (token del bot, credenciales de la base de datos y claves de API).
- Conserva una copia de los registros y la configuración para investigar; no compartas secretos.
- Si necesitas ayuda del proyecto, abre un aviso privado de seguridad e incluye pasos de reproducción depurados y la versión o commit de SnowBot.
- El equipo mantenedor solo puede corregir vulnerabilidades del código publicado; no puede cambiar tokens, recuperar datos ni solucionar problemas en otros servidores.

## Alcance

- **Incluido:** el código de este repositorio, los flujos de autenticación, los webhooks proporcionados por el proyecto y los artefactos de despliegue previstos (Dockerfiles y scripts).
- **Fuera del alcance:** servicios de terceros (Discord, proveedores externos de bases de datos) e instancias que no te pertenecen y para las que no tienes autorización de su propietario.

## Recomendaciones de seguridad para quienes autoalojan el bot

- Usa TLS en todos los endpoints y webhooks expuestos (Let's Encrypt es una opción válida).
- No expongas PostgreSQL directamente a internet. Usa una red interna, VPC o túneles SSH.
- Configura autenticación, contraseñas robustas y restricciones de red en PostgreSQL.
- No guardes secretos en el repositorio; utiliza variables de entorno, gestores de secretos o GitHub Secrets para CI.
- Limita las intenciones y los permisos de Discord del bot a lo estrictamente necesario.
- Activa las actualizaciones automáticas de dependencias (Dependabot) y las alertas de seguridad.
- Activa el análisis de secretos y la protección de pushes si están disponibles.
- Cambia los tokens del bot y las claves de API si sospechas que fueron comprometidos.
- Haz copias de seguridad periódicas de PostgreSQL y prueba restaurarlas.
- Supervisa los registros y genera alertas ante actividad sospechosa (cambios de configuración inesperados, eliminaciones masivas, etc.).

## Divulgación y reconocimientos

Se dará crédito a las personas investigadoras en las notas de versión o avisos de seguridad, salvo que soliciten permanecer en el anonimato. Para problemas graves, se podrá asignar un CVE o coordinar con CERT u otras entidades.

## Privacidad y telemetría

SnowBot no se conecta a servidores externos para reportar actividad ni recopila datos de uso de forma predeterminada. Si en el futuro se añade telemetría, deberá ser opcional, estar documentada y explicar claramente qué datos recopila y cómo desactivarla.

## Contacto

Utiliza preferentemente un aviso privado de seguridad de GitHub para este repositorio. Para otros asuntos, contacta al equipo mediante el servidor de soporte del proyecto.

Gracias por ayudar a mantener SnowBot seguro.
