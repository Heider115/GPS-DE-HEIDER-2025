# 🌐 Configuración de DNS (Opcional)

Si quieres usar tu propio dominio personalizado para tu mapa:

## Configuración para GitHub Pages

1. **Crea un archivo CNAME**
   ```
   echo "tu-dominio.com" > CNAME
   ```

2. **Configura DNS en tu proveedor**
   - Tipo: CNAME
   - Nombre: www (o @)
   - Valor: tu-usuario.github.io

## Configuración para Netlify

1. **Custom Domain en configuración**
   - Ve a Site settings > Domain management
   - Añade tu dominio personalizado
   - Sigue las instrucciones de DNS

## Configuración para Vercel

1. **Domain configuration**
   - Ve a tu proyecto > Settings > Domains
   - Añade tu dominio
   - Configura DNS según instrucciones

---

# 🔧 Variables de Configuración

## APIs Propias (Opcional)

Si quieres usar tus propias instancias de APIs:

```javascript
// En js/geocoding.js
const apiBase = 'https://tu-servidor-nominatim.com';

// En js/routing.js  
const apiBase = 'https://tu-servidor-osrm.com';
```

## Personalización Avanzada

### Cambiar bounds de España
```javascript
// En js/map.js
this.spainBounds = [
    [35.0, -9.5],  // Suroeste
    [43.9, 4.5]    // Noreste
];
```

### Modificar idioma de instrucciones
```javascript
// En js/routing.js
url.searchParams.set('language', 'es'); // Cambiar a 'en', 'fr', etc.
```

### Configurar cache del Service Worker
```javascript
// En sw.js
const urlsToCache = [
    // Añadir tus propias URLs aquí
    'https://tu-cdn.com/mi-recurso.js'
];
```

---

# 📊 Monitoreo y Analytics

## Agregar Google Analytics (Opcional)

```html
<!-- En index.html, dentro del <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Agregar Plausible Analytics

```html
<!-- En index.html, dentro del <head> -->
<script defer data-domain="tu-dominio.com" src="https://plausible.io/js/script.js"></script>
```

---

# 🚀 Optimizaciones Avanzadas

## Compresión de Assets

1. **Comprimir CSS/JS**
   ```bash
   # Usando terser para JavaScript
   npx terser js/app.js -o js/app.min.js -c -m
   
   # Usando cssnano para CSS
   npx cssnano styles/main.css styles/main.min.css
   ```

2. **Optimizar imágenes**
   ```bash
   # Usando imagemin
   npx imagemin icons/*.png --out-dir=icons/optimized
   ```

## Preload de recursos críticos

```html
<!-- En index.html -->
<link rel="preload" href="styles/main.css" as="style">
<link rel="preload" href="js/app.js" as="script">
<link rel="preconnect" href="https://tile.openstreetmap.org">
<link rel="preconnect" href="https://nominatim.openstreetmap.org">
```

---

# 🔒 Seguridad

## Headers de Seguridad

Si usas un servidor con headers personalizados:

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self' 'unsafe-inline' https: data:;
```

## Rate Limiting

Para APIs propias, implementar rate limiting:

```javascript
// Ejemplo básico de rate limiting
class RateLimiter {
    constructor(maxRequests = 100, timeWindow = 60000) {
        this.requests = new Map();
        this.maxRequests = maxRequests;
        this.timeWindow = timeWindow;
    }
    
    canMakeRequest(key) {
        const now = Date.now();
        const requests = this.requests.get(key) || [];
        
        // Limpiar requests antiguos
        const validRequests = requests.filter(time => now - time < this.timeWindow);
        
        if (validRequests.length >= this.maxRequests) {
            return false;
        }
        
        validRequests.push(now);
        this.requests.set(key, validRequests);
        return true;
    }
}
```

---

# 📱 Configuración Móvil

## Meta tags adicionales

```html
<!-- En index.html -->
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-touch-fullscreen" content="yes">
```

## Touch gestures

```javascript
// Configuración de gestos táctiles en map.js
const map = L.map('map', {
    zoomControl: false,
    attributionControl: true,
    doubleClickZoom: true,
    boxZoom: true,
    keyboard: true,
    scrollWheelZoom: true,
    dragging: true,
    touchZoom: true,
    bounceAtZoomLimits: false
});
```

---

# 🎨 Temas Personalizados

## Modo oscuro

```css
/* Añadir a styles/main.css */
@media (prefers-color-scheme: dark) {
    :root {
        --neutral-0: #1a1a1a;
        --neutral-100: #2d2d2d;
        --neutral-900: #ffffff;
    }
    
    .leaflet-tile {
        filter: brightness(0.6) invert(1) contrast(3) hue-rotate(200deg) saturate(0.3);
    }
}
```

## Variables CSS adicionales

```css
:root {
    /* Colores del mapa */
    --map-primary: #007AFF;
    --map-secondary: #34C759;
    --map-accent: #FF9500;
    --map-text: #1C1C1E;
    
    /* Sombras */
    --shadow-small: 0 2px 8px rgba(0,0,0,0.1);
    --shadow-medium: 0 4px 16px rgba(0,0,0,0.15);
    --shadow-large: 0 8px 32px rgba(0,0,0,0.2);
    
    /* Transiciones */
    --transition-fast: 150ms ease-out;
    --transition-normal: 250ms ease-out;
    --transition-slow: 400ms ease-in-out;
}
```

Esta configuración te permitirá personalizar completamente tu navegador de mapas según tus necesidades específicas.