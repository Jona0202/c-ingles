# 🇬🇧 Ruta Interactiva de Inglés · Método Cambridge (A1 → B1)

Aplicación web interactiva y PWA (Progressive Web App) diseñada para dominar el inglés desde nivel básico (A1+) hasta autonomía (B1), entrenar el oído (*connected speech*, dictado, discriminación auditiva) y aprender inglés técnico para desarrollo de software.

---

## 🚀 Cómo subir este proyecto a la Nube (GitHub Pages)

Para practicar a diario desde tu celular o computadora en Huancayo/Paccha, lo ideal es publicarlo en **GitHub Pages** (100% gratuito y con certificado SSL HTTPS para que el audio y la PWA funcionen a la perfección).

### Paso 1: Inicializar Git en esta carpeta
Abre tu terminal en esta carpeta (`proyecto-ingles-antigravity`) y ejecuta:

```bash
git init
git config user.name "TuNombre"
git config user.email "tu-email@gmail.com"
git branch -M main
```

### Paso 2: Crear el primer commit
```bash
git add .
git commit -m "feat: initial release of Cambridge English interactive app with PWA and LocalStorage"
```

### Paso 3: Crear tu repositorio en GitHub y subirlo
1. Ve a [GitHub.com](https://github.com) y crea un nuevo repositorio llamado: `proyecto-ingles` (o `cambridge-english`).
2. Conéctalo y haz push:
```bash
git remote add origin https://github.com/TU_USUARIO/proyecto-ingles.git
git push -u origin main
```

### Paso 4: Activar GitHub Pages
1. En GitHub, ve a tu repositorio → **Settings** (Configuración) → pestaña **Pages** (en el menú lateral izquierdo).
2. En **Build and deployment** > **Source**, selecciona `Deploy from a branch`.
3. Selecciona la rama `main` y la carpeta `/ (root)`, luego pulsa **Save**.
4. En 1 o 2 minutos tu app estará en vivo en:  
   `https://TU_USUARIO.github.io/proyecto-ingles/`

---

## 📱 Cómo instalarla como App en tu Celular (PWA)
1. Abre tu enlace de GitHub Pages en **Google Chrome** (Android) o **Safari** (iOS).
2. Toca los tres puntos del menú del navegador y elige **"Agregar a la pantalla principal"** o **"Instalar aplicación"**.
3. ¡Listo! Tendrás el ícono en tu teléfono y funcionará offline.

---

## 🧠 Características Implementadas
- **Metodología Cambridge por Fases:** A1+ (Cimientos), A2 (Comunicación), B1 (Autonomía) y Bonus Técnico (Software).
- **Persistencia con `localStorage`:** Los aciertos, preguntas resueltas y checklist se guardan automáticamente; nunca pierdes tu progreso al recargar o cerrar el navegador.
- **Contador de Racha Diaria (Streak):** Registra tus días consecutivos de estudio diario.
- **Laboratorio de Listening & TTS:** Selector de voz en inglés, control de velocidad normal/lenta, ejercicios de discriminación auditiva y dictado palabra por palabra.
- **Inglés Técnico para Programación:** Commits en imperativo, voz pasiva en documentación, simulación de standup meetings y reporte de bugs.
