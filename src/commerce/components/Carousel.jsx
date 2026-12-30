import { useProductStore } from '../../hooks';
import { ProductCard } from './ProductCard';

export const Carousel = () => {

  const { clothes } = useProductStore();

  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      { clothes.map( product => (
        <div key={ product._id } className="w-56 shrink-0">
          <ProductCard product={ product } />
        </div>
      ))}
    </div>
  );
};
