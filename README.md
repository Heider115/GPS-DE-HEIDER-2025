# 🗺️ Mi Mapa Personal - Navegador Español

Tu navegador de mapas personalizado, libre y sin restricciones. Funciona en toda España con capacidades offline para guardar rutas.

## ✨ Características

- 🌍 **Mapas libres**: Usa OpenStreetMap, sin restricciones comerciales
- 🔍 **Búsqueda avanzada**: Encuentra cualquier dirección en España
- 🛣️ **Navegación precisa**: Calcula rutas con OSRM (Open Source Routing Machine)
- 📱 **Diseño responsive**: Funciona perfectamente en móvil y desktop
- 💾 **Modo offline**: Guarda rutas y accede sin conexión
- 🚀 **PWA instalable**: Instala como aplicación nativa en tu dispositivo
- 🇪🇸 **Optimizado para España**: Búsquedas y mapas específicos para territorio español
- 🆓 **Completamente gratuito**: Sin API keys, sin límites, sin restricciones

## 🚀 Instalación Rápida

### Opción 1: GitHub Pages (Recomendado)

1. **Fork el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/mi-mapa-persistente.git
   cd mi-mapa-persistente
   ```

2. **Sube a GitHub**
   ```bash
   git add .
   git commit -m "Mi navegador de mapas personalizado"
   git push origin main
   ```

3. **Activa GitHub Pages**
   - Ve a tu repositorio en GitHub
   - Settings > Pages
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Guarda los cambios

4. **¡Listo!** Tu mapa estará disponible en:
   ```
   https://tu-usuario.github.io/mi-mapa-persistente
   ```

### Opción 2: Hosting Local

1. **Clona el proyecto**
   ```bash
   git clone https://github.com/tu-usuario/mi-mapa-persistente.git
   cd mi-mapa-persistente
   ```

2. **Instala un servidor local**
   ```bash
   # Con Python
   python -m http.server 8000
   
   # Con Node.js
   npx serve .
   
   # Con PHP
   php -S localhost:8000
   ```

3. **Abre tu navegador**
   ```
   http://localhost:8000
   ```

## 📱 Instalación como App

Una vez que tengas la aplicación funcionando:

1. **En móvil**:
   - Abre la URL en Chrome/Safari
   - Toca el botón "Añadir a pantalla de inicio"
   - Confirma la instalación

2. **En desktop**:
   - Abre la URL en Chrome/Edge
   - Busca el ícono de instalación en la barra de direcciones
   - Haz clic para instalar

## 🛠️ Funcionalidades

### 🔍 Búsqueda de Direcciones
- Busca cualquier dirección en España
- Resultados con información detallada
- Marcadores visuales en el mapa
- Búsqueda por nombre de calles, ciudades, códigos postales

### 🗺️ Navegación
- Centro automático en tu ubicación
- Zoom in/out con controles flotantes
- Mapas detallados de OpenStreetMap
- Marcadores de origen y destino

### 🛣️ Cálculo de Rutas
- Rutas optimizadas para vehículos
- Instrucciones paso a paso en español
- Cálculo de distancia y tiempo estimado
- Visualización de la ruta en el mapa

### 💾 Modo Offline
- Guarda rutas favoritas sin conexión
- Acceso a rutas guardadas offline
- Sincronización automática cuando hay conexión
- Gestión de rutas guardadas

### ⌨️ Atajos de Teclado
- `Escape`: Cerrar paneles / Nueva ruta
- `Ctrl+R`: Centrar en mi ubicación
- `Ctrl+S`: Guardar ruta (cuando está activa)
- `1-4`: Cambiar nivel de zoom (11-14)

## 🔧 Personalización

### Cambiar ubicación por defecto
Edita `js/map.js`, línea 11:
```javascript
center: [40.4168, -3.7038], // Madrid - cambia por tus coordenadas
```

### Modificar colores
Edita `styles/main.css`, variables CSS:
```css
:root {
  --primary-500: #007AFF; /* Color principal */
  --neutral-0: #FFFFFF;   /* Fondo principal */
}
```

### Configurar API propia
Si quieres usar tus propias APIs (opcional):
- Nominatim: https://nominatim.openstreetmap.org
- OSRM: https://router.project-osrm.org

## 🌍 APIs Utilizadas

| Servicio | Propósito | Gratuito |
|----------|-----------|----------|
| OpenStreetMap | Mapas base | ✅ |
| Nominatim | Búsqueda de direcciones | ✅ |
| OSRM | Cálculo de rutas | ✅ |

**Ventajas**: Sin API keys, sin límites de uso, sin restricciones comerciales.

## 📊 Compatibilidad

### Navegadores
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

### Dispositivos
- ✅ Desktop (Windows, macOS, Linux)
- ✅ Móvil (iOS, Android)
- ✅ Tablet

### Servicios Worker
- ✅ iOS Safari 11.1+
- ✅ Chrome 40+
- ✅ Firefox 44+

## 🆘 Solución de Problemas

### El mapa no carga
1. Verifica tu conexión a internet
2. Desactiva bloqueadores de anuncios
3. Actualiza el navegador
4. Limpia el cache del navegador

### Búsqueda no funciona
1. Verifica que estás conectado
2. Usa direcciones específicas de España
3. Prueba con códigos postales

### No se guardan rutas
1. Verifica que el navegador permite localStorage
2. Desactiva modo incógnito
3. Revisa el espacio disponible

### App no se instala
1. Usa HTTPS (requerido para PWA)
2. Verifica que el manifest.json es válido
3. Asegúrate de que el service worker funciona

## 📁 Estructura del Proyecto

```
mi-mapa-persistente/
├── index.html              # Página principal
├── manifest.json           # Configuración PWA
├── sw.js                  # Service Worker
├── styles/
│   └── main.css          # Estilos CSS
├── js/
│   ├── app.js           # Lógica principal
│   ├── map.js           # Manejo del mapa
│   ├── geocoding.js     # Búsqueda de direcciones
│   ├── routing.js       # Cálculo de rutas
│   └── offline.js       # Funcionalidad offline
├── icons/               # Iconos de la aplicación
└── README.md           # Este archivo
```

## 🚀 Deploy en Otros Servicios

### Netlify
1. Conecta tu repositorio
2. Build command: (ninguno)
3. Publish directory: `/`
4. ¡Deploy automático!

### Vercel
1. Importa desde GitHub
2. Framework: Other
3. Build command: (ninguno)
4. Output directory: `/`

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## 📄 Licencia

MIT License - Usado y modificado libremente.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas!

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Si tienes problemas o sugerencias:

1. Revisa la documentación
2. Busca en issues existentes
3. Crea un nuevo issue con detalles
4. Proporciona información del navegador y dispositivo

## 🏆 Créditos

- **Mapas**: OpenStreetMap contributors
- **Búsqueda**: Nominatim (OSM)
- **Rutas**: OSRM (Open Source Routing Machine)
- **Frontend**: Leaflet.js
- **Diseño**: Inter Font (Google Fonts)

---

**¡Disfruta de tu navegador de mapas personalizado! 🗺️✨**

> Desarrollado con ❤️ para la comunidad española