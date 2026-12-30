import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../hooks';

export const PrivateRoute = ({ children }) => {

    const { status, user } = useAuthStore();

    // Al recargar la página hay que esperar la validación del token antes de decidir
    if ( status === 'checking' ) {
        return <p role="status" className="py-16 text-center text-Gray">Verificando sesión...</p>
    }

    if ( user?.role !== 'authenticated-ADMIN' ) {
        return <Navigate to={ status === 'authenticated' ? '/' : '/auth/login' } replace />
    }

    return children;
}

PrivateRoute.propTypes = { children: PropTypes.node };
