# 🧪 Guía de Testing - Mejoras Sprint 1

## Cómo probar las nuevas funcionalidades

---

## 📱 1. MENÚ HAMBURGUESA MÓVIL

### Cómo probar:

1. **Abrir en móvil o reducir ventana**
   - Reducir el navegador a menos de 768px de ancho
   - O usar DevTools (F12) → Toggle device toolbar (Ctrl+Shift+M)

2. **Verificar botón hamburguesa**
   - Debe aparecer un botón con 3 líneas horizontales en la esquina superior derecha
   - Al hacer click, las líneas se transforman en una X

3. **Verificar menú lateral**
   - El menú debe deslizarse desde la derecha
   - Debe aparecer un backdrop oscuro con blur
   - El scroll de la página debe bloquearse

4. **Verificar contenido del menú**
   - Header con "Aromas Mayorista" y botón de cerrar
   - Si hay usuario logueado: avatar circular con inicial + nombre + email
   - Navegación con iconos: Inicio, Catálogo, Ofertas, Contacto, Mis Pedidos, Dashboard
   - Botón de cambio de tema
   - Contador de favoritos
   - Botón de cerrar sesión (o login/registro si no hay usuario)

5. **Verificar interacciones**
   - Click en cualquier link → menú se cierra automáticamente
   - Click en backdrop → menú se cierra
   - Click en botón X → menú se cierra
   - Animaciones suaves en todas las transiciones

### Casos de prueba:

- [ ] Menú se abre correctamente
- [ ] Menú se cierra al navegar
- [ ] Menú se cierra al hacer click fuera
- [ ] Scroll bloqueado cuando menú abierto
- [ ] Avatar muestra inicial correcta
- [ ] Contador de pedidos funciona
- [ ] Cambio de tema funciona desde el menú
- [ ] Botones de auth funcionan correctamente

---

## 🔔 2. NOTIFICACIONES TOAST MEJORADAS

### Cómo probar:

1. **Agregar producto al carrito**
   - Ir al catálogo
   - Click en "Añadir al carrito"
   - Debe aparecer toast verde con ✓ y mensaje
   - Progress bar debe animarse de derecha a izquierda
   - Toast desaparece automáticamente en 3 segundos

2. **Agregar a favoritos**
   - Click en el corazón de un producto
   - Toast verde: "Agregado a favoritos"
   - Click nuevamente: Toast azul: "Eliminado de favoritos"

3. **Producto sin stock**
   - Intentar agregar producto sin stock
   - Toast rojo con ✕ y mensaje de error

4. **Verificar estilos**
   - Icono debe tener animación bounce
   - Gradiente de fondo según tipo
   - Botón X debe rotar al hover
   - Progress bar visible en la parte inferior

### Casos de prueba:

- [ ] Toast success (verde) funciona
- [ ] Toast error (rojo) funciona
- [ ] Toast info (azul) funciona
- [ ] Toast warning (amarillo) funciona
- [ ] Progress bar se anima correctamente
- [ ] Botón de cerrar funciona
- [ ] Auto-cierre en 3 segundos
- [ ] Animación de entrada suave

---

## 🏷️ 3. BADGES EN PRODUCTOS

### Cómo probar:

1. **Ir al catálogo**
   - Navegar a `/catalogo`

2. **Verificar badges en productos**

   **Producto #1 (Difusor Luxury)**:
   - Debe mostrar badge verde "⭐ DESTACADO"
   - Stock: 50 unidades

   **Producto #2 (Esencia Lavanda)**:
   - Debe mostrar badge rojo "🔥 -20%"
   - Animación pulse continua
   - Stock: 100 unidades

   **Producto #3 (Vela Tropical)**:
   - Debe mostrar badge amarillo "⚡ ÚLTIMAS UNIDADES"
   - Stock: 8 unidades

3. **Verificar posicionamiento**
   - Badge en esquina superior izquierda
   - No debe tapar el botón de favoritos (superior derecha)
   - Debe ser visible sobre la imagen

4. **Verificar animaciones**
   - Badge de oferta debe pulsar
   - Icono debe tener bounce sutil
   - Entrada con slideInLeft

### Casos de prueba:

- [ ] Badge "DESTACADO" se muestra correctamente
- [ ] Badge "OFERTA" con porcentaje funciona
- [ ] Badge "ÚLTIMAS UNIDADES" aparece con stock bajo
- [ ] Badge "AGOTADO" aparece sin stock
- [ ] Animaciones funcionan correctamente
- [ ] Responsive en móvil (tamaño reducido)
- [ ] No interfiere con otros elementos

---

## 🎨 4. VERIFICACIÓN GENERAL

### Desktop (> 768px):

1. **Navbar**
   - [ ] Logo visible
   - [ ] Links de navegación visibles
   - [ ] Iconos de tema, wishlist, carrito visibles
   - [ ] Nombre de usuario visible (si está logueado)
   - [ ] Menú hamburguesa NO visible

2. **Catálogo**
   - [ ] Grid de productos (3-4 columnas)
   - [ ] Buscador moderno con gradiente
   - [ ] Filtros de categoría con pills
   - [ ] Badges visibles en productos
   - [ ] Hover effects en cards

3. **Toasts**
   - [ ] Aparecen en esquina superior derecha
   - [ ] Stack si hay múltiples
   - [ ] Animaciones suaves

### Mobile (< 768px):

1. **Navbar**
   - [ ] Logo visible
   - [ ] Links de navegación OCULTOS
   - [ ] Iconos visibles (tema, wishlist, carrito)
   - [ ] Nombre de usuario OCULTO
   - [ ] Menú hamburguesa VISIBLE

2. **Catálogo**
   - [ ] Grid de productos (2 columnas)
   - [ ] Buscador responsive
   - [ ] Filtros en múltiples líneas
   - [ ] Badges más pequeños
   - [ ] Touch-friendly

3. **Menú móvil**
   - [ ] Botón hamburguesa visible
   - [ ] Menú funcional
   - [ ] Navegación completa
   - [ ] Animaciones suaves

---

## 🐛 PROBLEMAS COMUNES Y SOLUCIONES

### Problema: Menú no se abre en móvil
**Solución**: Verificar que el ancho de ventana sea < 768px

### Problema: Badges no se ven
**Solución**: Verificar que los productos tengan los campos `featured`, `discount`, o `stock` bajo

### Problema: Toasts no aparecen
**Solución**: Verificar que ToastContext esté envolviendo la app

### Problema: Animaciones no funcionan
**Solución**: Verificar que los archivos .scss estén importados correctamente

---

## ✅ CHECKLIST FINAL

Antes de considerar completo:

- [ ] Menú móvil funciona en todos los tamaños
- [ ] Toasts aparecen para todas las acciones
- [ ] Badges se muestran según condiciones
- [ ] No hay errores en consola
- [ ] Responsive funciona correctamente
- [ ] Animaciones son suaves
- [ ] Temas light/dark funcionan
- [ ] Navegación completa disponible
- [ ] Performance es buena (sin lag)

---

## 📸 CAPTURAS RECOMENDADAS

Para documentar:

1. **Menú móvil abierto** (con usuario logueado)
2. **Catálogo con badges** (diferentes tipos)
3. **Toast de éxito** (producto agregado)
4. **Toast de error** (sin stock)
5. **Responsive en diferentes tamaños**

---

## 🎯 MÉTRICAS DE ÉXITO

- ✅ 100% de navegación disponible en móvil
- ✅ Feedback visual en todas las acciones
- ✅ Badges visibles en productos relevantes
- ✅ 0 errores de compilación
- ✅ Animaciones < 300ms
- ✅ Compatible con todos los navegadores modernos

---

¡Listo para probar! 🚀
