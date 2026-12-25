# Gremio de Exploradores

Aplicación web gamificada para clubes de lectura y comunidades literarias, construida con JavaScript modular (ES Modules), Firebase Authentication y Cloud Firestore. Combina el seguimiento de retos mensuales, misiones secundarias, biblioteca y atlas de géneros con mecánicas de rol (XP, prestigio, marcapáginas, objetos mágicos, acompañantes, huellas/cicatrices, encuentros con el Maestro del Calabozo y crónicas narrativas).

---

## Arquitectura general

La aplicación está organizada en módulos JS desacoplados que se comunican con Firestore (`aventureros`, `retos`, `misionesSecundarias`, `cronicasConclave`, `configuracion/temporadaActual`, `mundoEstado/arco_anomander_rake` y `temporadasCerradas`) y con Workers externos para generación narrativa sin spoilers.

- **Recompensas y balance (`motorRecompensas.js`, `controlNivel.js`)**: centraliza el cálculo y aplicación de recompensas al finalizar un libro, evitando cobros duplicados mediante `librosRecompensadosIds`.
- **Retos y misiones (`retos.js`, `retos.css`)**: gestiona el reto mensual activo, el archivo de retos pasados, las misiones secundarias (cuadrícula del mes en curso y archivo plegable filtrable por mes en `<details>`) y la publicación de nuevos retos mensuales.
- **Temporadas y episodios (`temporadas.js`, `cierreTemporada.js`)**: controla el ciclo anual/estacional, el avance de episodios vinculado a los retos mensuales y el cierre/consolidación de temporadas.
- **Arco narrativo especial (`eventoRake.js`)**: gestiona el evento de 3 temporadas vinculado al Episodio 6 (arco de Engendro de Luna) y el estado visual de los reinos en el Atlas.
- **Encuentros y botín (`maestroCalabozo.js`, `sistemaGamificacion.js`, `sistemaEstados.js`)**: genera combates o acertijos anti-spoilers, tablas de botín y acompañantes, huellas (rasgos y cicatrices) por género y evaluación del estado del aventurero.
- **Crónicas del Cónclave (`cronicas.js`, `cronicasConclave.js`)**: registra y muestra hitos de lectura, hallazgos relevantes y despachos/eventos fijados por temporada.

---

## Reglas clave de recompensas y progresión

- **Retos (`esReto: true`)**: otorgan **XP**, **prestigio de temporada**, **marcapáginas**, botín/acompañantes (si aplica en el encuentro) y huellas por género. La base de XP parte de las páginas efectivas (con tope de 600) y aplica los bonos activos de la mochila.
- **Lectura libre y misiones secundarias (`esReto: false`)**: otorgan **0 XP** y se centran en **prestigio de temporada**, marcapáginas, botín/acompañantes y huellas.
- **Idempotencia por obra**: si un `libroId` ya figura en `librosRecompensadosIds`, no se duplican XP, prestigio, marcapáginas ni contadores.
- **Curva de nivel (`controlNivel.js`)**: calcula los umbrales de nivel con la fórmula `300 * (nivel - 1)^1.5`.

---

## Módulos y funciones principales

### `motorRecompensas.js`
- `aplicarRecompensasFinalizacionLibro(params)`: lee el perfil del aventurero, gestiona ingresos/reemplazos en mochila y grupo de acompañantes, calcula bonos de objetos, aplica `esReto` para XP vs. prestigio, actualiza Firestore con `increment()` y dispara el registro de hitos en Crónicas.
- `deduplicarMochila(mochila)` / `deduplicarSeguidores(seguidores)`: limpian duplicados y conservan estados de equipamiento o fichas del banco.

### `retos.js`
- `cargarYRenderizarRetos()`: pinta el reto actual (`esActual === true` o el más reciente), resúmenes del Dungeon Master (con caché y respaldo local), biografía de autor y expediciones pasadas.
- `cargarMisionesSecundariasGlobales()`: separa las misiones activas del mes en curso de las de meses anteriores (colapsadas con filtro por mes).
- `terminarReto(retoId, puntos, elementoBoton)` / `completarMisionSecundaria(misionId, elementoBoton)`: invocan el encuentro del Maestro del Calabozo, aplican recompensas con `esReto: true` o `esReto: false`, registran en biblioteca/Atlas y abren el hilo de Taberna.
- `publicarRetoMensual(db, retoData, { marcarComoActual })`: desactiva el reto anterior si corresponde, crea el nuevo documento en `retos` y llama a `avanzarEpisodioConReto` para avanzar el episodio activo.

### `temporadas.js` y `cierreTemporada.js`
- `obtenerEstadoTemporadaActual(db)`: consulta `configuracion/temporadaActual` (con respaldos en `retos` y calendario).
- `comprobarBienvenidaTemporada(db, userId, userData)`: muestra el modal introductorio si cambió la temporada activa y evalúa el disparador del Episodio 6.
- `avanzarEpisodioConReto(db, params)`: incrementa `episodioNumero` hasta `totalEpisodios` (por defecto `12`, alineado con el ciclo anual) y actualiza el título/introducción del episodio.
- `cerrarTemporadaYProclamarCampeon(db, options)` / `cerrarYAvanzarTemporada(db, options)`: consolidan el prestigio de temporada, guardan instantáneas, proclaman campeón/reliquia (cuando aplica), registran crónica de cierre y reinician el contador de episodios para el nuevo ciclo.


### `maestroCalabozo.js`, `sistemaGamificacion.js` y `sistemaEstados.js`
- `generarEnfrentamientoFinal(titulo, autor, genero)`: crea un combate o acertijo sin spoilers (vía Worker con respaldo local de 10 combates y 10 acertijos) y sortea botín/acompañantes.
- `procesarRecompensaPorGeneros(userId, generos, paginas)`: evalúa probabilidades de rasgos y cicatrices según los géneros del libro.
- `calcularStatsTotales(...)` y `calcularEstadoAventurero(...)`: suman modificadores de atributos y determinan el estado actual del aventurero por afinidad.

### `cronicas.js` y `cronicasConclave.js`
- `registrarHitosRecompensa(...)`, `registrarCronicaEvento(...)` y `generarYGuardarCronicaCierre(...)`: guardan entradas idempotentes en `cronicasConclave`.
- `renderizarCronicasConclave(db, contenedorId, filtros)`: muestra los despachos fijados arriba y los hitos filtrables por temporada y tipo.

---
