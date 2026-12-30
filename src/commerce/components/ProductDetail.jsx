import { useState } from 'react';
import { formatPrice } from '../../helpers';
import { AddToCartButton } from './AddToCartButton';
import { ProductImage } from './ProductImage';
import { productPropType } from './productPropType';

export const ProductDetail = ({ product }) => {

  const images = product.images || [];
  const [ selectedImage, setSelectedImage ] = useState( 0 );

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div>
        <ProductImage
          src={ images[selectedImage]?.url }
          alt={ product.name }
          className="aspect-square w-full rounded-lg sm:aspect-[3/4]"
        />

        { images.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-2">
            { images.map( ( image, index ) => (
              <button
                key={ image.public_id || image.url }
                type="button"
                aria-label={ `Ver foto ${ index + 1 }` }
                aria-pressed={ index === selectedImage }
                onClick={ () => setSelectedImage( index ) }
                className={ `h-16 w-14 overflow-hidden rounded-md border-2 ${ index === selectedImage ? 'border-Fuchsia' : 'border-transparent opacity-70 hover:opacity-100' }` }
              >
                <ProductImage src={ image.url } alt="" className="h-full w-full" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <h1 className="pr-10 text-2xl font-bold leading-tight sm:pr-8">{ product.name }</h1>
        <p className="mt-2 text-2xl font-bold text-Fuchsia">{ formatPrice( product.price ) }</p>
        <p className="mt-4 whitespace-pre-line text-Gray">{ product.description }</p>

        <dl className="my-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          <dt className="text-Gray">Talle</dt>
          <dd>{ product.size }</dd>
          <dt className="text-Gray">Categoría</dt>
          <dd>{ product.category }</dd>
          <dt className="text-Gray">Stock</dt>
          <dd>{ product.stock > 0 ? `${ product.stock } disponibles` : 'Sin stock' }</dd>
        </dl>

        <AddToCartButton stock={ product.stock } className="mt-auto w-full" />
      </div>
    </div>
  );
};

ProductDetail.propTypes = { product: productPropType.isRequired };
