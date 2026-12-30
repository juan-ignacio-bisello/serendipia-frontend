import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../hooks';
import { showError } from '../../helpers';

export const AuthLayout = ({ title, children }) => {

  const { status, errorMessage } = useAuthStore();

  useEffect(() => {
    if ( errorMessage ) showError( 'No pudimos continuar', errorMessage );
  }, [errorMessage]);

  if ( status === 'authenticated' ) return <Navigate to="/" replace />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.2 }}
      className="panel mx-auto mt-4 max-w-sm p-6 sm:p-8"
    >
      <h1 className="mb-6 text-2xl font-bold">{ title }</h1>
      { children }
    </motion.div>
  );
};

AuthLayout.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
};
