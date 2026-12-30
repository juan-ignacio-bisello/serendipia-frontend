import { useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useProductStore } from '../../hooks';
import { getCategoryFromSlug } from '../../helpers';
import { NotFoundPage } from '../page/NotFoundPage';
import { PageSEO } from '../../routes/PageSEO';
import { CategoryNav } from './CategoryNav';
import { GridList } from './GridList';

export const ProductCategoryPage = () => {

    const { category: slug } = useParams();
    const category = getCategoryFromSlug( slug );
    const { startLoadingProductsByCategory } = useProductStore();

    const loadCategory = useCallback( () => {
      if ( category ) startLoadingProductsByCategory( category );
    }, [category, startLoadingProductsByCategory]);

    useEffect(() => {
      loadCategory();
    }, [loadCategory]);

    if ( !category ) return <NotFoundPage />;

    return (
      <>
        <PageSEO
          title={ `${ category } | Serendipia` }
          description={ `${ category } en Serendipia: mirá los modelos, talles y precios disponibles.` }
        />
        <CategoryNav className="-mx-4 mb-6 overflow-x-auto px-4 pb-1 md:hidden" />
        <h1 className="mb-6 font-display text-4xl text-Lime sm:text-5xl">{ category }</h1>
        <GridList onRetry={ loadCategory } />
      </>
    );
};
