import PropTypes from 'prop-types';
import { useProductStore } from '../../hooks';
import { ProductCard } from './ProductCard';

const gridClass = 'grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';

export const GridList = ({ onRetry }) => {

  const { clothes, status } = useProductStore();

  if ( status === 'loading' ) {
    return (
      <div role="status" className={ gridClass }>
        <span className="sr-only">Cargando productos...</span>
        { Array.from({ length: 5 }, ( _, index ) => (
          <div key={ index } className="panel overflow-hidden motion-safe:animate-pulse">
            <div className="aspect-[3/4] bg-Line/50" />
            <div className="space-y-3 p-4">
              <div className="h-4 rounded bg-Line/50" />
              <div className="h-4 w-1/2 rounded bg-Line/50" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if ( status === 'error' ) {
    return (
      <div role="alert" className="py-16 text-center">
        <p className="mb-4 text-Gray">No pudimos cargar los productos.</p>
        <button type="button" className="btn btn-secondary" onClick={ onRetry }>Reintentar</button>
      </div>
    );
  }

  if ( clothes.length === 0 ) {
    return <p className="py-16 text-center text-Gray">Todavía no hay productos en esta sección.</p>;
  }

  return (
    <div className={ gridClass }>
      { clothes.map( product => <ProductCard key={ product._id } product={ product } /> ) }
    </div>
  );
};

GridList.propTypes = { onRetry: PropTypes.func.isRequired };
