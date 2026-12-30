import { Link, Outlet } from 'react-router-dom';
import { Icon } from '../components/Icon';

export const AdminPanelPage = () => {

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">
          <Link to="/product/admin" className="hover:text-Pink">Panel de administración</Link>
        </h1>
        <Link to="/product/admin/add" className="btn btn-primary">
          <Icon name="plus" className="h-5 w-5" /> Agregar producto
        </Link>
      </div>

      <Outlet />
    </>
  );
};
