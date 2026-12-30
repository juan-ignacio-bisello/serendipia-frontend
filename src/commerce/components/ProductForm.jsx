import { ProductFields } from './ProductFields';

const emptyProduct = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category: '',
  size: '',
};

export const ProductForm = () => (
  <ProductFields title="Agregar un nuevo producto" initialValues={ emptyProduct } />
);
