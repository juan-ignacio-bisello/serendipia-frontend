import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import { useProductStore } from '../../hooks';
import { CATEGORIES, SIZES, getErrorMessage, showError, showToast } from '../../helpers';
import { ProductImage } from './ProductImage';

// Formulario compartido por "Agregar" (sin id) y "Editar" (con id)
export const ProductFields = ({ title, id, initialValues, currentImages = [] }) => {

  const navigate = useNavigate();
  const { startSavingProduct } = useProductStore();

  const [ formValues, setFormValues ] = useState( initialValues );
  const [ imageFiles, setImageFiles ] = useState( [] );
  const [ previews, setPreviews ] = useState( [] );
  const [ isSaving, setIsSaving ] = useState( false );

  useEffect(() => {
    const urls = imageFiles.map( file => URL.createObjectURL( file ) );
    setPreviews( urls );
    return () => urls.forEach( url => URL.revokeObjectURL( url ) );
  }, [imageFiles]);

  const onInputChange = ({ target }) => {
    setFormValues({ ...formValues, [target.name]: target.value });
  };

  const onSubmit = async( event ) => {
    event.preventDefault();
    setIsSaving( true );

    try {
      await startSavingProduct( formValues, imageFiles, id );
      showToast( id ? 'Producto actualizado' : 'Producto agregado' );
      navigate( '/product/admin' );
    } catch (error) {
      showError( 'No se pudo guardar', getErrorMessage( error, 'Revisá los datos y probá de nuevo.' ) );
      setIsSaving( false );
    }
  };

  const visibleImages = previews.length > 0 ? previews : currentImages.map( image => image.url );

  return (
    <form onSubmit={ onSubmit } className="panel mx-auto max-w-xl space-y-5 p-5 sm:p-6">
      <h2 className="text-xl font-bold">{ title }</h2>

      <div>
        <label htmlFor="name" className="label">Nombre</label>
        <input id="name" name="name" type="text" className="field" value={ formValues.name } onChange={ onInputChange } required />
      </div>

      <div>
        <label htmlFor="description" className="label">Descripción</label>
        <textarea id="description" name="description" rows="4" className="field" value={ formValues.description } onChange={ onInputChange } required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="price" className="label">Precio ($)</label>
          <input id="price" name="price" type="number" min="0" step="0.01" inputMode="decimal" className="field" value={ formValues.price } onChange={ onInputChange } required />
        </div>
        <div>
          <label htmlFor="stock" className="label">Stock</label>
          <input id="stock" name="stock" type="number" min="0" step="1" inputMode="numeric" className="field" value={ formValues.stock } onChange={ onInputChange } required />
        </div>
        <div>
          <label htmlFor="category" className="label">Categoría</label>
          <select id="category" name="category" className="field" value={ formValues.category } onChange={ onInputChange } required>
            <option value="" disabled>Elegir</option>
            { CATEGORIES.map( category => <option key={ category }>{ category }</option> ) }
          </select>
        </div>
        <div>
          <label htmlFor="size" className="label">Talle</label>
          <select id="size" name="size" className="field" value={ formValues.size } onChange={ onInputChange } required>
            <option value="" disabled>Elegir</option>
            { SIZES.map( size => <option key={ size }>{ size }</option> ) }
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="images" className="label">Fotos</label>
        <input
          id="images"
          name="images"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          multiple
          required={ !id }
          className="field text-sm file:mr-3 file:rounded-md file:border-0 file:bg-Line file:px-3 file:py-1.5 file:text-White"
          onChange={ ({ target }) => setImageFiles( Array.from( target.files ) ) }
        />
        <p className="mt-1.5 text-sm text-Gray">
          { id ? 'Si elegís fotos nuevas, reemplazan a las actuales. ' : '' }Hasta 10 fotos de 10 MB cada una.
        </p>

        { visibleImages.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            { visibleImages.map( ( url, index ) => (
              <ProductImage key={ url } src={ url } alt={ `Foto ${ index + 1 }` } className="h-20 w-16 rounded-md" />
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <Link to="/product/admin" className="btn btn-secondary flex-1">Cancelar</Link>
        <button type="submit" className="btn btn-primary flex-1" disabled={ isSaving }>
          { isSaving ? 'Guardando...' : 'Guardar' }
        </button>
      </div>
    </form>
  );
};

ProductFields.propTypes = {
  title: PropTypes.string.isRequired,
  id: PropTypes.string,
  initialValues: PropTypes.object.isRequired,
  currentImages: PropTypes.array,
};
