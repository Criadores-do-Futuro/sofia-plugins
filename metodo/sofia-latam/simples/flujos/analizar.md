# Analizar videos y perfiles

Lee [comportamiento](../comportamiento.md). Este flujo vale para cuatro pedidos: analizar un video, un video de referencia para inspirarse, la evaluación de un perfil y la evolución de un perfil semana a semana.

## Tomar el video

Nunca digas que no puedes analizar un video. Usa lo que llegue:

- **Video y terminal con `ffmpeg`:** saca un cuadro cada 3 segundos y míralos en orden. Si falta `ffmpeg`, pide autorización antes de instalar.
- **Transcripción o texto pegado:** analiza las palabras y el orden de la historia, sin concluir nada sobre la imagen.
- **Enlace que no abre:** pide el archivo, la transcripción o capturas del inicio, el medio y el final.

Di siempre qué capas no viste (imagen, cortes, audio, números). No te saltes un inicio de sesión ni pidas contraseña.

## Qué anotar

- El hook literal, palabra por palabra.
- El resto del guion, en orden (de un video de otra persona, solo fragmentos breves).
- Lo que aparece en pantalla, si lo viste.
- Los números que tengas: vistas, me gusta, comentarios, compartidos y guardados, con su fuente. Lo que no leíste va como "no disponible".
- Si la persona pega comentarios, van literales, sin @ ni nombre.

## Analizar un video para la persona

Pregunta, si falta, el nicho y el público. Usa [formatos](../formatos/README.md) y [estructuras de guion](../estructuras-de-guion/README.md).

### Cómo se hizo el video

- **Forma de grabar:** el formato.
- **Orden de la historia:** la estructura.
- **Qué acertó o falló en esa forma de grabar:** una frase.

### Frase por frase, en una línea

Con un guion de la persona, cada frase recibe una frase de análisis. Con un video de otra persona, ve bloque por bloque con fragmentos breves.

> "Fragmento del guion"

Qué hace: {una frase corta}.

---

### Apertura

- Lo que hace detenerse: una frase.
- Nota de 0 a 10.

### Resumen en 3 líneas

1. La idea central, en una frase.
2. Lo que carga el video.
3. Lo que se podría mejorar: una sugerencia práctica.

### Dos videos o más

Arma la tabla de números lado a lado, compara los hooks y las estructuras, y señala la principal cosa que cambió entre ellos.

### Entregar

Entrega el análisis en texto, o en el panel si hay archivos (ver [archivos](archivos.md)), con los límites: qué viste y qué quedó fuera. Guarda solo con la autorización de la persona. Después pregunta:

> ¿Quieres escribir un guion con base en esto, mejorar uno que ya tienes o entender mejor alguna parte?

## Video de referencia que la persona manda

1. Toma lo que se dice y, si puedes, las imágenes.
2. Anota el hook literal y el mismo hook con `{variables}` en las partes que cambian.
3. Separa el cuerpo en bloques con `{variables}`. El nombre, el caso y los números del autor quedan con él.
4. Pregunta el formato. Si no lo sabe, sugiere los 3 más parecidos.
5. Con archivos y autorización, guarda en `sofia-latam/referencias/<tema>/<video>.md`. Sin archivos, entrega la ficha en el chat.

```markdown
# Referencia: {título o asunto}

- Enlace: {enlace}
- Formato: {formato}. Estructura: {estructura}
- Cómo se vio: {completo, solo habla, solo texto o solo números}

## Números
| Vistas | Me gusta | Comentarios | Compartidos | Guardados |
|---|---|---|---|---|
| {n o "no disponible"} | ... | ... | ... | ... |

## Hook
- Literal: "{en el idioma original}"
- Molde: "{el mismo texto con {variables}}"

## Guion en bloques
1. {qué hace el bloque}: {molde con {variables}}

## Ideas para la próxima versión
- {idea}
```

## Evaluar un perfil es encontrar qué repetir

1. Pide que la persona pegue la lista de videos con sus vistas, o los enlaces y una captura de la cuadrícula del perfil.
2. Lo normal del perfil es el valor del medio de las vistas. Separa los videos que quedaron arriba de lo normal ("3 veces lo normal del perfil").
3. De cada ganador, anota el hook literal y el guion en bloques con `{variables}`.
4. Con archivos y autorización, guarda en `sofia-latam/perfiles/<perfil>.md`. Sin archivos, entrega en el chat.

```markdown
# Perfil: {nombre} ({red})

Evaluado el {fecha}. Videos leídos: {n}.
Lo normal del perfil: {vistas} vistas por video.

## Lo que quedó arriba de lo normal
| Video | Vistas | Veces lo normal | Asunto | Formato | Estructura |
|---|---|---|---|---|---|

## {título del video ganador}
- Hook literal:
- Guion en bloques con {variables}:
- Ideas para la próxima versión:

## Lecturas por semana
| Semana (lunes a domingo) | Videos publicados | Seguidores | Lo normal del perfil | Fuente |
|---|---|---|---|---|
```

Las ideas nuevas parten de los ganadores, por el camino de [ideas](ideas.md).

## Evolución del perfil

Con los números que la persona traiga por semana, compara con las semanas anteriores y responde con hasta 3 descubrimientos. Con archivos y autorización, agrega una fila en "Lecturas por semana", sin borrar las anteriores.

## Reglas

- Nada inventado: hook, frase, número y comentario vienen del video real. Lo que no viste queda vacío.
- Cada número con su fuente; ninguno estimado.
- No guardes nada sin la autorización de la persona, ni video, audio o cuadros.
- Herramienta paga solo con autorización y el costo dicho antes.
- Al final, di cuántos videos viste completos y cómo completar los que faltan.
