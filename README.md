# Pokopia Companion

La idea es tener una especie de compañero de partida para Pokémon Pokopia, donde puedas consultar las cosas sin estar abriendo veinte pestañas cada vez que quieres saber algo del juego.

Tiene Pokédex, objetos, recetas, información de pueblos, buscador y progreso personal. También he montado una parte de administración para revisar los datos y de dónde salen, porque no sirve de mucho una guía si la información no es fiable.


Guía y planificador para consultar Pokémon, objetos, recetas y pueblos de Pokémon Pokopia y guardar el progreso.

El proyecto separa la aplicación, el procesamiento reproducible de datos y la administración de fuentes. La base local V3.1 conserva procedencia y versiones; las recomendaciones explican su motivo.

[De dónde salen los datos](#de-dónde-salen-los-datos) · [Qué está hecho en local](#qué-está-hecho-en-local) · [Instalación y arranque](#instalación-y-arranque) · [Comprobar datos y aplicación](#comprobar-datos-y-aplicación)


## Por dónde empezaría

Cuando tengo una receta en mente, lo que quiero es encontrarla, ver qué pide y dejar apuntado lo que me falta. Ese es el recorrido que yo probaría primero entre el buscador y el planificador. La parte de administración está aparte y conserva de dónde ha salido cada dato.

## Cómo se ve

Así se veía la app durante el desarrollo: la portada con el buscador y las distintas secciones, y la parte de planificación de pueblos desde el móvil.

![Portada de Pokopia Companion](docs/screenshots/iteration-2/home-desktop.png)

<p align="center"><img src="docs/screenshots/iteration-3-town-mobile.png" alt="Planificación de pueblos en móvil" width="300"></p>

---

## De dónde salen los datos

La copia privada de investigación de Serebii no se sube a Git ni se publica. La aplicación usa hechos estructurados derivados y textos propios: no muestra la copia de la web ni enlaza directamente sus recursos gráficos.

## Qué está hecho en local

- Procesamiento reproducible de las **2.532 páginas capturadas** de la V3.1 en una base SQLite canónica y archivos JSONL que conservan la procedencia de los datos.
- Modelo de dominio en PostgreSQL con versiones, contratos de promoción que exigen revisión, permisos explícitos y migraciones RLS.
- Web con Next.js pensada primero para móvil: búsqueda con datos reales, Pokédex, objetos, recetas, pueblos, recomendaciones explicadas y progreso privado local.
- App de administración separada para revisar fuentes, entidades, huecos y calidad de los datos. Si falta la configuración necesaria, el acceso queda cerrado.

La base local con datos está en `data/canonical/v3.1/pokopia-canonical.sqlite`. Configura `POKOPIA_DATABASE_PATH` solo si quieres usar otra ruta.

## Instalación y arranque

```bash
npm install
npm run data:process
npm run data:validate
npm run dev             # web: http://localhost:3000
npm run dev:admin       # administración: http://localhost:3001
```

Antes de abrir la administración, copia `.env.example` a `.env.local` y configura sus dos secretos exclusivos. Sin ellos, la app de administración bloquea el acceso.

## Comprobar datos y aplicación

```bash
npm run data:verify-source
npm run format:check
npm run lint
npm run typecheck
npm test
npm run test:postgres --workspace @pokopia/db
npm run build
npm run test:e2e
```

La prueba de PostgreSQL usa una instancia local temporal de PostgreSQL 16. Aplicar las migraciones en Supabase, promover los datos revisados al PostgreSQL alojado y desplegar en Vercel requiere las credenciales del proyecto; la compilación local no hace esos pasos. Los secretos se quedan fuera de Git.
