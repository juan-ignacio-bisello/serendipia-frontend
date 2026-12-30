import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../../hooks';
import { CATEGORIES, confirmDelete, formatPrice, getErrorMessage, showError, showToast } from '../../helpers';
import { ProductImage } from './ProductImage';

const ALL = 'Todos';

export const ProductList = () => {

  const { clothes, status, startLoadingProducts, startDeletingProduct } = useProductStore();
  const [ filter, setFilter ] = useState( ALL );

  useEffect(() => {
    startLoadingProducts();
  }, [startLoadingProducts]);

  const handleDelete = async( product ) => {

    const isConfirmed = await confirmDelete(`¿Eliminar "${ product.name }"?`, 'También se borran sus fotos. No se puede deshacer.');
    if ( !isConfirmed ) return;

    try {
      await startDeletingProduct( product._id );
      showToast( 'Producto eliminado' );
    } catch (error) {
      showError( 'No se pudo eliminar', getErrorMessage( error, 'Probá de nuevo.' ) );
    }
  };

  if ( status === 'loading' ) return <p role="status" className="py-10 text-center text-Gray">Cargando productos...</p>;

  if ( status === 'error' ) {
    return (
      <div role="alert" className="py-10 text-center">
        <p className="mb-4 text-Gray">No pudimos cargar los productos.</p>
        <button type="button" className="btn btn-secondary" onClick={ startLoadingProducts }>Reintentar</button>
      </div>
    );
  }

  const visibleProducts = filter === ALL ? clothes : clothes.filter( product => product.category === filter );

  return (
    <>
      <div role="group" aria-label="Filtrar por categoría" className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
        { [ ALL, ...CATEGORIES ].map( option => (
          <button
            key={ option }
            type="button"
            aria-pressed={ filter === option }
            className={ `chip ${ filter === option ? 'chip-active' : '' }` }
            onClick={ () => setFilter( option ) }
          >
            { option }
          </button>
        ))}
      </div>

      { visibleProducts.length === 0
        ? <p className="py-10 text-center text-Gray">No hay productos para mostrar.</p>
        : (
          <ul className="panel divide-y divide-Line">
            { visibleProducts.map( product => (
              <li key={ product._id } className="flex flex-wrap items-center gap-x-4 gap-y-3 p-3 sm:flex-nowrap sm:p-4">
                <ProductImage src={ product.images?.[0]?.url } alt={ product.name } className="h-16 w-14 shrink-0 rounded-md" />

                <div className="min-w-0 flex-1">
                  <h2 className="font-medium leading-snug">{ product.name }</h2>
                  <p className="text-sm text-Gray">{ product.category } · Talle { product.size }</p>
                </div>

                <div className="text-right tabular-nums sm:w-40">
                  <p className="font-medium">{ formatPrice( product.price ) }</p>
                  <p className={ `text-sm ${ product.stock > 0 ? 'text-Gray' : 'text-Danger' }` }>
                    { product.stock > 0 ? `Stock: ${ product.stock }` : 'Sin stock' }
                  </p>
                </div>

                <div className="flex w-full gap-2 sm:w-auto">
                  <Link to={ `/product/admin/edit/${ product._id }` } className="btn btn-secondary flex-1" aria-label={ `Editar ${ product.name }` }>
                    Editar
                  </Link>
                  <button type="button" className="btn btn-danger flex-1" aria-label={ `Eliminar ${ product.name }` } onClick={ () => handleDelete( product ) }>
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )
      }
    </>
  );
};
