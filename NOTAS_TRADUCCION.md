# Notas de la versión en español latinoamericano

Esta copia de SnowBot incluye una traducción de la interfaz y de las respuestas visibles al español latinoamericano: comandos, opciones, botones, formularios, paneles, mensajes de ayuda, mensajes de estado y errores, además de la documentación principal.

## Comandos en Discord

Los nombres internos originales de los comandos se conservan para evitar romper configuraciones y llamadas existentes. Se añadieron nombres localizados para `es-419`, de modo que Discord puede mostrar los nombres en español a las personas que usan ese idioma en su cliente.

## Personalidad de Snow

Se añadió el comando `/pregunta` para la respuesta de personaje sobre Rosalina. Cuando la pregunta trata de Rosalina, la respuesta es exactamente:

> Simon w, es mi vieja, no la veas

También se contempla la misma respuesta cuando una persona menciona directamente al bot y le hace una pregunta sobre Rosalina. Una mención casual de Rosalina no activa la respuesta.

## Límite del sistema conversacional

El repositorio original no incluye una integración con un modelo de IA conversacional. Por eso `/pregunta` no simula que puede responder cualquier cosa: para preguntas que no coinciden con la respuesta especial, informa que todavía no hay un modelo de conversación conectado.

## Verificación realizada

- Se comprobó la sintaxis de todos los archivos JavaScript con `node --check`.
- Se probaron los casos de activación y no activación de la respuesta especial de Rosalina.
- No se ejecutó una prueba integral del bot contra Discord ni la base de datos; para ello se necesita instalar las dependencias y configurar las credenciales y servicios del entorno.
