import { Navigate, Routes, Route } from 'react-router-dom';
import { AdminPanelPage, ProductEdit, ProductForm, ProductList } from '../';

export const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminPanelPage />}>
        <Route index element={<ProductList />} />
        <Route path="list" element={<Navigate to="/product/admin" replace />} />
        <Route path="add" element={<ProductForm />} />
        <Route path="edit/:id" element={<ProductEdit />} />
        <Route path="*" element={<p className="text-Gray">Página no encontrada</p>} />
      </Route>
    </Routes>
  );
};
