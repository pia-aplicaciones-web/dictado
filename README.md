# 📱 DictaPro - Guía Rápida para Pia

---

### ‼️ **AVISO IMPORTANTE SOBRE LA URL DE DESPLIEGUE** ‼️

Para que todas las funcionalidades, especialmente la **instalación de la aplicación en el móvil (PWA)**, funcionen correctamente, es crucial que el proyecto se despliegue y se acceda a través de la siguiente URL:

## 👉 **[https://dictapro.vercel.app](https://dictapro.vercel.app)** 👈

---

## 📂 Guía para subir a GitHub (Carpeta Completa)

Si estás creando un nuevo repositorio y quieres subir todos los archivos de este proyecto, abre tu terminal en la carpeta raíz y ejecuta los siguientes comandos:

```bash
# Inicializar el repositorio y crear el README
echo "# dictado" >> README.md
git init

# Agregar todos los archivos (carpeta completa)
git add .

# Realizar el primer commit
git commit -m "first commit - carga completa DictaPro"

# Configurar la rama principal y el origen remoto
git branch -M main
git remote add origin https://github.com/pia-aplicaciones-web/dictado.git

# Subir los archivos a GitHub
git push -u origin main
```

---

### 🚀 Configuración en Vercel
1. Ve a **Settings** > **Environment Variables**.
2. No necesitas ninguna API Key para esta versión de dictado directo.
3. Asegúrate de que el "Root Directory" sea la base del proyecto.

### 📱 Uso en Móvil
- Abre la app en Safari (iOS) o Chrome (Android).
- Toca el botón de **Compartir** o los **Tres puntos**.
- Selecciona **"Agregar a inicio"** para usarla como una App real.
- El botón de **Micrófono** iniciará el dictado. Al terminar, usa el botón de **Copiar** (Ticket) o **Compartir** para enviar el texto con el formato `[DD/MM - HH:mm]`.# dictado
# dictado
# dictado
