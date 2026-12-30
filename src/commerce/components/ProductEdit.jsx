import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProductStore } from '../../hooks';
import { getErrorMessage, showError } from '../../helpers';
import { ProductFields } from './ProductFields';

export const ProductEdit = () => {

  const navigate = useNavigate();
  const { id } = useParams();
  const { startLoadingProductById } = useProductStore();

  const [ product, setProduct ] = useState( null );

  useEffect(() => {

    const fetchProduct = async() => {
      try {
        setProduct( await startLoadingProductById( id ) );
      } catch (error) {
        showError( 'No se pudo cargar el producto', getErrorMessage( error, 'Probá de nuevo.' ) );
        navigate( '/product/admin' );
      }
    };

    fetchProduct();
  }, [id, navigate, startLoadingProductById]);

  if ( !product ) return <p role="status" className="py-10 text-center text-Gray">Cargando producto...</p>;

  const { name, description, price, stock, category, size, images } = product;

  return (
    <ProductFields
      title="Editar producto"
      id={ id }
      initialValues={{ name, description, price, stock, category, size }}
      currentImages={ images }
    />
  );
};
