import { Link } from 'react-router-dom';
import { useUiStore } from '../../hooks';
import { formatPrice } from '../../helpers';
import { AddToCartButton } from './AddToCartButton';
import { ProductImage } from './ProductImage';
import { productPropType } from './productPropType';

export const ProductCard = ({ product }) => {

  const { handlerProductDetail } = useUiStore();

  // Click normal: vista rápida. Con Ctrl, Cmd o Shift se abre la página del producto.
  const onOpenDetail = ( event ) => {
    if ( event.ctrlKey || event.metaKey || event.shiftKey ) return;
    event.preventDefault();
    handlerProductDetail( product );
  };

  return (
    <article className="panel flex flex-col overflow-hidden transition-colors hover:border-Fuchsia">
      <Link to={ `/producto/${ product._id }` } onClick={ onOpenDetail } className="group flex-1">
        <ProductImage
          src={ product.images?.[0]?.url }
          alt={ product.name }
          className={ `aspect-[3/4] w-full ${ product.stock > 0 ? '' : 'opacity-40' }` }
        />
        <div className="p-3 sm:p-4">
          <h2 className="line-clamp-2 font-medium leading-snug group-hover:text-Pink">{ product.name }</h2>
          <p className="mt-1 text-sm text-Gray">Talle { product.size }</p>
          <p className="mt-2 text-lg font-bold text-Fuchsia">{ formatPrice( product.price ) }</p>
        </div>
      </Link>

      <div className="px-3 pb-3 sm:px-4 sm:pb-4">
        <AddToCartButton stock={ product.stock } className="w-full" />
      </div>
    </article>
  );
};

ProductCard.propTypes = { product: productPropType.isRequired };
