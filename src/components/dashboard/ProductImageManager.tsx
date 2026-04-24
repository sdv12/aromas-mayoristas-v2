'use client';

import { useState } from 'react';
import { Product } from '@/types/product';
import { useToast } from '@/context/ToastContext';
import styles from './ProductImageManager.module.scss';

interface Props {
  product: Product;
  onUpdate: (productId: string, images: string[]) => void;
}

export default function ProductImageManager({ product, onUpdate }: Props) {
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState<string[]>(product.images || []);
  const toast = useToast();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar tamaño
    if (file.size > 5 * 1024 * 1024) {
      toast.error('La imagen es muy grande. Máximo 5MB');
      return;
    }

    // Validar tipo
    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
      toast.error('Formato no válido. Solo JPG, PNG o WebP');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al subir imagen');
      }

      const newImages = [...images, data.url];
      setImages(newImages);
      onUpdate(product.id, newImages);
      toast.success('Imagen subida exitosamente');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al subir imagen');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    onUpdate(product.id, newImages);
    toast.info('Imagen eliminada');
  };

  const handleSetPrimary = (index: number) => {
    const newImages = [...images];
    const [primaryImage] = newImages.splice(index, 1);
    newImages.unshift(primaryImage);
    setImages(newImages);
    onUpdate(product.id, newImages);
    toast.success('Imagen principal actualizada');
  };

  return (
    <div className={styles.manager}>
      <h3>Imágenes del Producto</h3>

      <div className={styles.gallery}>
        {images.map((img, index) => (
          <div key={index} className={styles.imageCard}>
            <img src={img} alt={`${product.name} ${index + 1}`} />
            {index === 0 && <span className={styles.primaryBadge}>Principal</span>}
            <div className={styles.actions}>
              {index !== 0 && (
                <button
                  onClick={() => handleSetPrimary(index)}
                  className={styles.primaryBtn}
                  title="Establecer como principal"
                >
                  ⭐
                </button>
              )}
              <button
                onClick={() => handleRemoveImage(index)}
                className={styles.deleteBtn}
                title="Eliminar imagen"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}

        {/* Botón para agregar nueva imagen */}
        <label className={styles.uploadCard}>
          <input
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            onChange={handleFileSelect}
            disabled={uploading}
            style={{ display: 'none' }}
          />
          <div className={styles.uploadContent}>
            {uploading ? (
              <>
                <span className={styles.spinner}>⏳</span>
                <span>Subiendo...</span>
              </>
            ) : (
              <>
                <span className={styles.uploadIcon}>📷</span>
                <span>Agregar imagen</span>
                <span className={styles.uploadHint}>JPG, PNG o WebP (máx 5MB)</span>
              </>
            )}
          </div>
        </label>
      </div>

      {images.length === 0 && (
        <p className={styles.emptyState}>
          No hay imágenes. Agrega al menos una imagen para el producto.
        </p>
      )}
    </div>
  );
}
