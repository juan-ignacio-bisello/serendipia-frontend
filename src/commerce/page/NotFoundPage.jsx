import { Link } from 'react-router-dom';
import { PageSEO } from '../../routes/PageSEO';

export const NotFoundPage = () => (
  <div className="py-16 text-center">
    <PageSEO title="Página no encontrada | Serendipia" description="Esta página no existe." noIndex />
    <h1 className="mb-3 font-display text-4xl text-Lime">No encontramos esta página</h1>
    <p className="mb-6 text-Gray">Puede que el producto ya no esté o que el enlace sea incorrecto.</p>
    <Link to="/" className="btn btn-primary">Ver todas las prendas</Link>
  </div>
);
