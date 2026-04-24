'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button/Button';
import ConfirmDialog from '@/components/ui/ConfirmDialog/ConfirmDialog';

/**
 * Componente temporal para desarrollo
 * Permite resetear el localStorage y recargar los datos mock
 * ELIMINAR EN PRODUCCIÓN
 */
export default function ResetButton() {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleReset = () => {
    // Limpiar localStorage
    localStorage.removeItem('mayorista_products');
    localStorage.removeItem('mayorista-cart-storage');
    localStorage.removeItem('mayorista_orders');
    
    // Recargar página
    window.location.reload();
  };

  return (
    <>
      <div style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        zIndex: 999,
      }}>
        <Button
          variant="danger"
          size="small"
          onClick={() => setShowConfirm(true)}
          style={{
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        >
          🔄 Reset
        </Button>
      </div>

      {showConfirm && (
        <ConfirmDialog
          title="Resetear Datos"
          message="Esto eliminará todos los productos, carrito y pedidos del localStorage. Los datos se recargarán desde products.mock.ts. ¿Continuar?"
          confirmText="Sí, resetear"
          cancelText="Cancelar"
          type="warning"
          onConfirm={handleReset}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
}
