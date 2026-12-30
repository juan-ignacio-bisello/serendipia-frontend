import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { increment } from '../../store';

export const AddToCartButton = ({ stock, className = '' }) => {

  const dispatch = useDispatch();
  const [ isAdded, setIsAdded ] = useState( false );

  useEffect(() => {
    if ( !isAdded ) return;
    const timer = setTimeout( () => setIsAdded( false ), 1200 );
    return () => clearTimeout( timer );
  }, [isAdded]);

  const onAddToCart = () => {
    dispatch( increment() );
    setIsAdded( true );
  };

  const hasStock = stock > 0;

  return (
    <button
      type="button"
      className={ `btn px-2 ${ hasStock ? 'btn-primary' : 'btn-secondary' } ${ className }` }
      onClick={ onAddToCart }
      disabled={ !hasStock }
    >
      { !hasStock ? 'Sin stock' : isAdded ? 'Agregado' : 'Agregar al carrito' }
    </button>
  );
};

AddToCartButton.propTypes = {
  stock: PropTypes.number,
  className: PropTypes.string,
};
