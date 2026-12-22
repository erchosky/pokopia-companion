# Pokopia Companion

**Una libreta de partida para Pokémon Pokopia: buscas, planificas y apuntas lo que te falta.**

![Portada de Pokopia Companion con el buscador y los accesos directos](docs/capturas/portada.webp)

| Estado        | Dónde funciona                | Hecho con                                |
| ------------- | ----------------------------- | ---------------------------------------- |
| 👉🏼👈🏻 A medias | Navegador, escritorio y móvil | Next.js, TypeScript, SQLite y PostgreSQL |

La idea es tener una especie de compañero de partida para Pokémon Pokopia, donde puedas consultar las cosas sin estar abriendo veinte pestañas cada vez que quieres saber algo del juego.

Tiene Pokédex, objetos, recetas, información de pueblos, buscador y progreso personal. También he montado una parte de administración para revisar los datos y de dónde salen, porque no sirve de mucho una guía si la información no es fiable.

[Así se ve](#así-se-ve) · [Qué puedes hacer](#qué-puedes-hacer) · [Por dónde empezaría](#por-dónde-empezaría) · [Cómo arrancarlo](#cómo-arrancarlo) · [De dónde salen los datos](#de-dónde-salen-los-datos) · [Pruebas](#pruebas)

## Así se ve

**Progreso de la partida**

![Sección My Pokopia con el siguiente paso recomendado](docs/capturas/progreso.webp)

**Planificación de un pueblo en el móvil**

<img src="docs/capturas/pueblo-movil.webp" alt="Planificador de pueblos en un móvil" width="300">

**Navegación actual, sin datos cargados**

![Cabecera nueva y aviso de que falta generar la base de datos](docs/capturas/sin-datos.webp)

_La portada, el progreso y el pueblo son capturas reales de una versión anterior, porque la base de datos no se publica. La última es de la versión actual._

## Qué puedes hacer

- Procesamiento reproducible de las **2.532 páginas capturadas** de la V3.1 en una base SQLite canónica y archivos JSONL que conservan la procedencia de los datos.
- Modelo de dominio en PostgreSQL con versiones, contratos de promoción que exigen revisión, permisos explícitos y migraciones RLS.
- Web con Next.js pensada primero para móvil: búsqueda con datos reales, Pokédex, objetos, recetas, pueblos, recomendaciones explicadas y progreso privado local.
- App de administración separada para revisar fuentes, entidades, huecos y calidad de los datos. Si falta la configuración necesaria, el acceso queda cerrado.

La base local con datos está en `data/canonical/v3.1/pokopia-canonical.sqlite`. Configura `POKOPIA_DATABASE_PATH` solo si quieres usar otra ruta.

## Por dónde empezaría

Cuando tengo una receta en mente, lo que quiero es encontrarla, ver qué pide y dejar apuntado lo que me falta. Ese es el recorrido que yo probaría primero entre el buscador y el planificador. La parte de administración está aparte y conserva de dónde ha salido cada dato.

## Cómo arrancarlo

```bash
npm install
npm run data:process
npm run data:validate
npm run dev             # web: http://localhost:3000
npm run dev:admin       # administración: http://localhost:3001
```

Sin la base privada también se puede compilar y ver la interfaz, con una base mínima inventada:

```bash
node scripts/create-example-database.mjs ./data/canonical/example.sqlite
POKOPIA_DATABASE_PATH="$PWD/data/canonical/example.sqlite" npm run dev
```

Antes de abrir la administración, copia `.env.example` a `.env.local` y configura sus dos secretos exclusivos. Sin ellos, la app de administración bloquea el acceso.

## De dónde salen los datos

La copia privada de investigación de Serebii no se sube a Git ni se publica. La aplicación usa hechos estructurados derivados y textos propios: no muestra la copia de la web ni enlaza directamente sus recursos gráficos.

## Pruebas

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
