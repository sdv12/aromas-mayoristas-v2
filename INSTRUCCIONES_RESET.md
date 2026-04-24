# 🔄 INSTRUCCIONES PARA RESETEAR DATOS

## Problema: Productos sin stock en localStorage

Si los productos muestran "sin stock" es porque el localStorage tiene datos antiguos sin el campo `stock`.

## Solución 1: Limpiar localStorage desde la consola del navegador

1. Abre las DevTools (F12)
2. Ve a la pestaña "Console"
3. Ejecuta estos comandos:

```javascript
// Limpiar productos
localStorage.removeItem('mayorista_products');

// Limpiar carrito
localStorage.removeItem('mayorista-cart-storage');

// Limpiar pedidos (opcional)
localStorage.removeItem('mayorista_orders');

// Recargar página
location.reload();
```

## Solución 2: Limpiar desde Application/Storage

1. Abre las DevTools (F12)
2. Ve a la pestaña "Application" (Chrome) o "Storage" (Firefox)
3. En el menú lateral, expande "Local Storage"
4. Haz clic en tu dominio (localhost:3000)
5. Busca y elimina estas claves:
   - `mayorista_products`
   - `mayorista-cart-storage`
   - `mayorista_orders` (opcional)
6. Recarga la página (F5)

## Solución 3: Agregar botón de reset temporal

Puedes agregar temporalmente este código en cualquier página para resetear:

```tsx
<button onClick={() => {
  localStorage.removeItem('mayorista_products');
  localStorage.removeItem('mayorista-cart-storage');
  window.location.reload();
}}>
  🔄 Resetear Datos
</button>
```

## Verificación

Después de limpiar el localStorage:

1. Recarga la página
2. Los productos deberían cargarse con stock desde `products.mock.ts`
3. Verifica que cada producto muestre su stock disponible
4. Intenta agregar productos al carrito

## Productos Mock Actualizados

Ahora hay 20 productos con diferentes stocks:

- **Stock alto (80-120)**: Esencias populares
- **Stock medio (45-75)**: Difusores y velas estándar
- **Stock bajo (15-40)**: Productos premium y edición limitada

### Ejemplos:
- Difusor Luxury: 50 unidades
- Esencia Lavanda: 100 unidades
- Difusor Premium Gold: 15 unidades (edición limitada)
- Vela Chocolate Naranja: 25 unidades
- Home Spray Algodón Limpio: 95 unidades

## Nota Importante

El localStorage se usa actualmente para simular una base de datos. Cuando implementes el backend real, estos datos vendrán del servidor y no habrá este problema.
