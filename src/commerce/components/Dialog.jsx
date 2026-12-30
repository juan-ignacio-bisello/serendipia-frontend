import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

// Usa <dialog> nativo: el navegador se encarga de encerrar el foco y de cerrar con Escape.
// Se monta dentro de <AnimatePresence> para que tenga animación de salida.
export const Dialog = ({ label, onClose, className = '', children, ...motionProps }) => {

  const dialogRef = useRef( null );

  useEffect(() => {
    const previousFocus = document.activeElement;

    dialogRef.current.showModal();
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = '';
      previousFocus?.focus?.();
    }
  }, []);

  return (
    <motion.dialog
      ref={ dialogRef }
      aria-label={ label }
      className={ `p-0 text-White backdrop:bg-black/70 ${ className }` }
      onCancel={ ( event ) => {
        event.preventDefault();
        onClose();
      }}
      onClick={ ( event ) => {
        // El contenido cubre todo el diálogo: un click en el propio <dialog> es en el fondo
        if ( event.target === dialogRef.current ) onClose();
      }}
      { ...motionProps }
    >
      { children }
    </motion.dialog>
  );
};

Dialog.propTypes = {
  label: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  className: PropTypes.string,
  children: PropTypes.node,
};
