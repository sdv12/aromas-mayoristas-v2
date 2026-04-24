'use client';

import { useState } from 'react';
import { useProducts } from '@/context/ProductContext';
import { useToast } from '@/context/ToastContext';
import { Product } from '@/types/product';
import Button from '@/components/ui/Button/Button';
import ProductImageManager from './ProductImageManager';
import styles from './ProductManagement.module.scss';

export default function ProductManagement() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const toast = useToast();

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showImageManager, setShowImageManager] = useState<Product | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    retailPrice: '',
    wholesalePrice: '',
    category: 'Difusores',
    stock: '',
  });

  const categories = ['Difusores', 'Esencias', 'Velas', 'Home Spray'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.retailPrice || !formData.wholesalePrice) {
      toast.error('Completa los campos obligatorios');
      return;
    }

    const productData: Partial<Product> = {
      name: formData.name,
      description: formData.description,
      retailPrice: parseFloat(formData.retailPrice),
      wholesalePrice: parseFloat(formData.wholesalePrice),
      category: formData.category,
      stock: parseInt(formData.stock) || 0,
      images: [],
    };

    try {
      if (editingProduct) {
        await updateProduct({
          ...editingProduct,
          ...productData,
        } as Product);
        toast.success('Producto actualizado');
      } else {
        await addProduct(productData as Omit<Product, 'id'>);
        toast.success('Producto creado');
      }

      resetForm();
    } catch (error) {
      toast.error('Error al guardar producto');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || '',
      retailPrice: product.retailPrice.toString(),
      wholesalePrice: product.wholesalePrice.toString(),
      category: product.category,
      stock: product.stock.toString(),
    });
    setShowForm(true);
  };

  const handleDelete = async (productId: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;

    try {
      await deleteProduct(productId);
      toast.success('Producto eliminado');
    } catch (error) {
      toast.error('Error al eliminar producto');
    }
  };

  const handleImageUpdate = async (productId: string, images: string[]) => {
    try {
      const product = products.find(p => p.id === productId);
      if (!product) return;
      
      await updateProduct({
        ...product,
        images,
        image: images[0],
      });
      toast.success('Imágenes actualizadas');
    } catch (error) {
      toast.error('Error al actualizar imágenes');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      retailPrice: '',
      wholesalePrice: '',
      category: 'Difusores',
      stock: '',
    });
    setEditingProduct(null);
    setShowForm(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Gestión de Productos</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancelar' : '+ Nuevo Producto'}
        </Button>
      </div>

      {showForm && (
        <form className={styles.form} onSubmit={handleSubmit}>
          <h3>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h3>

          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label>Nombre *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Categoría *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Precio Minorista *</label>
              <input
                type="number"
                step="0.01"
                value={formData.retailPrice}
                onChange={(e) => setFormData({ ...formData, retailPrice: e.target.value })}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Precio Mayorista *</label>
              <input
                type="number"
                step="0.01"
                value={formData.wholesalePrice}
                onChange={(e) => setFormData({ ...formData, wholesalePrice: e.target.value })}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Stock</label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Descripción</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
            />
          </div>

          <div className={styles.formActions}>
            <Button type="button" onClick={resetForm} style={{ background: '#666' }}>
              Cancelar
            </Button>
            <Button type="submit">
              {editingProduct ? 'Actualizar' : 'Crear'} Producto
            </Button>
          </div>
        </form>
      )}

      <div className={styles.productList}>
        {products.map((product) => (
          <div key={product.id} className={styles.productCard}>
            <div className={styles.productImage}>
              {product.image ? (
                <img src={product.image} alt={product.name} />
              ) : (
                <div className={styles.noImage}>Sin imagen</div>
              )}
              {product.images && product.images.length > 1 && (
                <span className={styles.imageCount}>+{product.images.length - 1}</span>
              )}
            </div>

            <div className={styles.productInfo}>
              <h3>{product.name}</h3>
              <p className={styles.category}>{product.category}</p>
              <div className={styles.prices}>
                <span>Minorista: ${product.retailPrice}</span>
                <span>Mayorista: ${product.wholesalePrice}</span>
              </div>
              <p className={styles.stock}>Stock: {product.stock}</p>
            </div>

            <div className={styles.productActions}>
              <button
                onClick={() => setShowImageManager(product)}
                className={styles.imageBtn}
                title="Gestionar imágenes"
              >
                📷
              </button>
              <button
                onClick={() => handleEdit(product)}
                className={styles.editBtn}
                title="Editar"
              >
                ✏️
              </button>
              <button
                onClick={() => handleDelete(product.id)}
                className={styles.deleteBtn}
                title="Eliminar"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {showImageManager && (
        <div className={styles.modal} onClick={() => setShowImageManager(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.closeBtn}
              onClick={() => setShowImageManager(null)}
            >
              ✕
            </button>
            <h2>{showImageManager.name}</h2>
            <ProductImageManager
              product={showImageManager}
              onUpdate={handleImageUpdate}
            />
          </div>
        </div>
      )}
    </div>
  );
}
