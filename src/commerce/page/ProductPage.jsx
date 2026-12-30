import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProductStore } from '../../hooks';
import { getCategoryPath } from '../../helpers';
import { PageSEO } from '../../routes/PageSEO';
import { ProductDetail } from '../components/ProductDetail';
import { NotFoundPage } from './NotFoundPage';

export const ProductPage = () => {

  const { id } = useParams();
  const { startLoadingProductById } = useProductStore();

  const [ product, setProduct ] = useState( null );
  const [ status, setStatus ] = useState( 'loading' );    // loading -- ready -- not-found -- error

  const loadProduct = useCallback( async() => {
    setStatus( 'loading' );
    try {
      setProduct( await startLoadingProductById( id ) );
      setStatus( 'ready' );
    } catch (error) {
      // 400: el id no tiene un formato válido
      const isMissing = [ 400, 404 ].includes( error?.response?.status );
      setStatus( isMissing ? 'not-found' : 'error' );
    }
  }, [id, startLoadingProductById]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  if ( status === 'loading' ) return <p role="status" className="py-16 text-center text-Gray">Cargando producto...</p>;
  if ( status === 'not-found' ) return <NotFoundPage />;
  if ( status === 'error' ) {
    return (
      <div role="alert" className="py-16 text-center">
        <p className="mb-4 text-Gray">No pudimos cargar el producto.</p>
        <button type="button" className="btn btn-secondary" onClick={ loadProduct }>Reintentar</button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <PageSEO title={ `${ product.name } | Serendipia` } description={ product.description } />
      <Link to={ getCategoryPath( product.category ) } className="mb-4 inline-flex min-h-11 items-center text-sm text-Gray hover:text-Pink">
        Ver más { product.category.toLowerCase() }
      </Link>
      <ProductDetail product={ product } />
    </div>
  );
};
