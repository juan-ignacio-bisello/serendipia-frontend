import { useEffect } from 'react';
import { useProductStore } from '../../hooks';
import { CategoryNav } from '../components/CategoryNav';
import { GridList } from '../components/GridList';

export const HomePage = () => {

  const { startLoadingProducts } = useProductStore();

  useEffect(() => {
    startLoadingProducts();
  }, [startLoadingProducts]);

  return (
    <>
      <CategoryNav className="-mx-4 mb-6 overflow-x-auto px-4 pb-1 md:hidden" />
      <h1 className="mb-6 font-display text-4xl text-Lime sm:text-5xl">Todas las prendas</h1>
      <GridList onRetry={ startLoadingProducts } />
    </>
  )
}
