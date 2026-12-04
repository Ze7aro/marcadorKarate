# Marcador Kenshukan

Aplicación de escritorio multiplataforma para gestionar competencias de Karate (**Kata** y **Kumite**), con ventanas de proyección en tiempo real para el público. Desarrollada con **Tauri v2 + React 18 + TypeScript**.

También puede ejecutarse en el navegador como **PWA** (modo web), con funcionalidad reducida respecto de la versión de escritorio.

## Estado del proyecto

| Módulo | Estado |
| --- | --- |
| Kata | ✅ Implementado |
| Kumite | ✅ Implementado |
| Estadísticas e historial | ✅ Implementado |
| Internacionalización (es / en / ja) | ✅ Implementado |

**Versión actual:** 1.1.0

## Características

### Kata

- Alta manual de competidores o importación desde Excel (con plantilla descargable).
- Evaluación con **3 o 5 jueces**:
  - 5 jueces: se descartan la nota más alta y la más baja y se suman las 3 centrales.
  - 3 jueces: se descarta la nota más alta y se suman las 2 restantes.
- Descalificación de competidores, historial de rondas y resultados finales con posiciones.
- Ventana de proyección sincronizada en tiempo real.
- Exportación de resultados a **Excel** y **PDF**.
- Guardado de competencias en el historial (SQLite).

### Kumite

- Alta de competidores y generación automática de **bracket de eliminación**.
- Marcador Aka (rojo) / Shiro (blanco) con **Wazari** e **Ippon**.
- Penalizaciones (**Chui**, **Hansoku**) derivadas del conteo de faltas (*atenai*).
- Timer configurable por combate y puntos para ganar configurables.
- **Encho-sen** (tiempo extra), **Hantei** (decisión), **Kiken** y **Shikaku**.
- Avance automático del ganador en el bracket y resultados finales.
- Ventana de proyección sincronizada en tiempo real.

### General

- Catálogo de categorías importable, reutilizable entre Kata y Kumite.
- Dashboard de estadísticas e historial de competencias, con exportación a PDF.
- Sesión en curso persistida en `localStorage` (no se pierde al recargar).
- Selector de idioma: español, inglés y japonés.
- Indicador de conexión y soporte offline (PWA).

## Tecnologías

**Frontend**

- React 18 + TypeScript, Vite 5
- HeroUI v2 + Tailwind CSS 3, Framer Motion
- React Router 6
- Context API + `useReducer` para el estado
- React Hook Form + Zod (formularios y validación)
- i18next / react-i18next
- XLSX (Excel), jsPDF + jspdf-autotable (PDF)
- react-hot-toast (notificaciones)
- vite-plugin-pwa (modo web)

**Backend (Tauri)**

- Tauri v2 + Rust
- `rusqlite` para el historial
- Plugins: `opener`, `store`, `sql`, `dialog`, `fs`

## Requisitos

### Desarrollo

- **Node.js** 18 o superior
- **pnpm** (recomendado)
- **Rust** 1.70+ ([rustup.rs](https://rustup.rs/))
- Windows: Visual Studio Build Tools (C++) y WebView2

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install -y \
  build-essential curl wget file libssl-dev \
  libayatana-appindicator3-dev librsvg2-dev \
  libwebkit2gtk-4.1-dev libxdo-dev

# Para ejecutar AppImage en algunas distribuciones
sudo apt install -y libfuse2
```

### Ejecución

- Windows 10+
- macOS 10.15+
- Linux moderno con WebKitGTK 4.1

## Instalación

```bash
git clone <url-del-repo>
cd marcadorKarate
pnpm install
```

## Uso en desarrollo

```bash
# App de escritorio (Vite + Rust, con hot reload del frontend)
pnpm tauri dev

# Solo frontend en el navegador (modo web / PWA)
pnpm dev
```

En modo web la comunicación entre ventanas usa `BroadcastChannel` y no está disponible el historial en SQLite.

Para ver logs de Rust:

```powershell
# Windows (PowerShell)
$env:RUST_LOG="debug"; pnpm tauri dev
```

```bash
# Linux / macOS
RUST_LOG=debug pnpm tauri dev
```

## Scripts

| Script | Descripción |
| --- | --- |
| `pnpm dev` | Servidor de Vite (modo web) |
| `pnpm build` | Type-check + build del frontend |
| `pnpm preview` | Previsualiza el build web |
| `pnpm tauri dev` | App de escritorio en desarrollo |
| `pnpm tauri build` | Build de producción para el sistema actual |
| `pnpm build:linux` | Paquetes `.deb` + `.AppImage` (solo en Linux) |
| `pnpm build:linux:deb` | Solo `.deb` (solo en Linux) |
| `pnpm build:linux:appimage` | Solo `.AppImage` (solo en Linux) |

## Build de producción

```bash
pnpm tauri build
```

Genera los instaladores en `src-tauri/target/release/bundle/`:

| Sistema | Formatos | Carpeta |
| --- | --- | --- |
| Windows | `.msi`, `.exe` (NSIS) | `msi/`, `nsis/` |
| macOS | `.app`, `.dmg` | `macos/`, `dmg/` |
| Linux | `.deb`, `.AppImage` | `deb/`, `appimage/` |

### Linux

Tauri no genera paquetes Linux desde Windows. Los scripts `build:linux*` ejecutan antes `scripts/check-linux-build.mjs`, que aborta si no se está en Linux. Desde Windows, usá **WSL2**, una máquina Linux o CI (compilar dentro del sistema de archivos de WSL es más rápido que en `/mnt/c`).

Instalación del paquete generado:

```bash
# Debian / Ubuntu
sudo apt install ./src-tauri/target/release/bundle/deb/marcador-karate_1.1.0_amd64.deb

# AppImage
chmod +x src-tauri/target/release/bundle/appimage/marcador-karate_1.1.0_amd64.AppImage
./src-tauri/target/release/bundle/appimage/marcador-karate_1.1.0_amd64.AppImage
```

## Rutas de la aplicación

| Ruta | Pantalla |
| --- | --- |
| `/inicio` | Inicio / selección de módulo |
| `/kata` | Panel de control de Kata |
| `/kata-display` | Proyección de Kata |
| `/kumite` | Panel de control de Kumite |
| `/kumite-display` | Proyección de Kumite |
| `/estadisticas` | Estadísticas e historial |

## Estructura del proyecto

```
marcadorKarate/
├── public/                  # manifest.json y assets estáticos (PWA)
├── scripts/
│   ├── check-linux-build.mjs   # Verifica que el build Linux corra en Linux
│   └── generate_test_data.js   # Genera datos de prueba
├── src/
│   ├── assets/              # Logos e íconos
│   ├── components/          # Componentes compartidos (uploader, historial, idioma…)
│   ├── config/              # Configuración del sitio
│   ├── context/             # ConfigContext, KataContext, KumiteContext, I18nProvider
│   │                        # + persistencia y sincronización de proyección de Kumite
│   ├── hooks/               # useCrossPlatformChannel, useTimer, useCategoryCatalog…
│   ├── i18n/                # Configuración y traducciones (es, en, ja)
│   ├── lib/updater.ts       # Actualizaciones automáticas (desactivado)
│   ├── pages/
│   │   ├── KataComponents/    # Panel, evaluación, resultados y proyección de Kata
│   │   ├── KumiteComponents/  # Setup, match, bracket, timer y proyección de Kumite
│   │   ├── KataPage.tsx
│   │   ├── KumitePage.tsx
│   │   ├── StatsPage.tsx
│   │   └── index.tsx
│   ├── styles/              # Tema, estilos globales y de proyección
│   ├── types/               # Tipos y eventos
│   ├── utils/               # bracketUtils, excelUtils, pdfUtils, puntuaciones…
│   ├── App.tsx
│   └── main.tsx
├── src-tauri/
│   ├── src/
│   │   ├── commands/        # database.rs, window.rs
│   │   ├── models/          # kata.rs
│   │   ├── utils/           # db_init.rs
│   │   └── lib.rs
│   ├── capabilities/        # Permisos de Tauri
│   ├── Cargo.toml
│   └── tauri.conf.json
├── TESTING.md
└── package.json
```

## Backend: comandos Tauri

| Comando | Descripción |
| --- | --- |
| `open_kata_display` / `close_kata_display` | Abre/cierra la ventana de proyección de Kata |
| `open_kumite_display` / `close_kumite_display` | Abre/cierra la ventana de proyección de Kumite |
| `toggle_fullscreen` | Alterna pantalla completa |
| `is_window_open` | Indica si una ventana está abierta |
| `guardar_competencia_kata` | Guarda una competencia de Kata en el historial |
| `obtener_historial_competencias` | Lista el historial |
| `obtener_detalles_competencia` | Detalle de una competencia |
| `eliminar_competencia` | Elimina una competencia del historial |

Para agregar un comando nuevo: crear la función `#[tauri::command]` en `src-tauri/src/commands/`, registrarla en `generate_handler![...]` de `lib.rs` y llamarla desde el frontend con `invoke` de `@tauri-apps/api/core`.

## Base de datos

El historial se guarda en SQLite (`kata_history.db`) dentro del directorio de datos de la app:

- **Windows:** `%APPDATA%\com.jhml.marcador-karate\kata_history.db`
- **macOS:** `~/Library/Application Support/com.jhml.marcador-karate/kata_history.db`
- **Linux:** `~/.local/share/com.jhml.marcador-karate/kata_history.db`

Tablas (ver `src-tauri/src/utils/db_init.rs`):

- `competencias` — nombre, fecha, tipo (`kata` | `kumite`), área
- `categorias` — nombre y título, por competencia
- `competidores_kata` — nombre, edad, puntaje final, posición, descalificado
- `puntajes_jueces` — puntaje de cada juez por competidor

Las claves foráneas usan `ON DELETE CASCADE`. La sesión activa de Kata/Kumite y el catálogo de categorías se guardan en `localStorage`.

## Comunicación entre ventanas

La ventana de control y la de proyección se sincronizan mediante el **sistema de eventos de Tauri** (`emit` / `listen`). El hook `useCrossPlatformChannel` abstrae este mecanismo y usa `BroadcastChannel` como alternativa en modo web.

## Testing

Ver la [Guía de Testing](./TESTING.md) para las pruebas manuales. Para generar datos de prueba:

```bash
node scripts/generate_test_data.js
```

## Troubleshooting

- **`cargo: command not found`** — Instalá Rust desde [rustup.rs](https://rustup.rs/).
- **WebKitGTK no encontrado (Linux)** — Ubuntu/Debian: `libwebkit2gtk-4.1-dev`; Fedora: `webkit2gtk4.1-devel`; Arch: `webkit2gtk-4.1`.
- **El build falla en Windows** — Instalá Visual Studio Build Tools (C++) y ejecutá `rustup target add x86_64-pc-windows-msvc`.
- **`build:linux` falla en Windows** — Es esperado: ejecutalo dentro de WSL2 o Linux.
- **La proyección no se sincroniza** — Verificá que ambas ventanas estén abiertas, revisá la consola y los logs con `RUST_LOG=debug`.
- **La base de datos no se crea** — Verificá permisos de escritura en el directorio de datos y revisá los logs de Rust.

## Convenciones

- Frontend: ESLint + Prettier.
- Backend: `cargo fmt`.
- Commits en español con prefijo: `[FIX]`, `[ADD]`, `[WIP]`, `feat:`.

## Roadmap

- [ ] Guardar competencias de Kumite en el historial SQLite
- [ ] Activar las actualizaciones automáticas (Tauri Updater)
- [ ] Impresión de certificados
- [ ] Sincronización en red entre equipos
- [ ] Integración con sistemas externos

## Licencia

[MIT](./LICENSE) © 2026 Ze7aro
