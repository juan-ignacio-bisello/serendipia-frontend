import { AnimatePresence } from 'framer-motion';
import { useUiStore } from '../../hooks';
import { Dialog } from './Dialog';
import { Icon } from './Icon';
import { ProductDetail } from './ProductDetail';

export const ProductModal = () => {

  const { ClearModal, isItemModalOpen, selectedProduct } = useUiStore();

  return (
    <AnimatePresence>
      { isItemModalOpen && selectedProduct && (
        <Dialog
          label={ selectedProduct.name }
          onClose={ ClearModal }
          className="panel m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.2 }}
        >
          <div className="relative p-4 sm:p-6">
            <button
              type="button"
              aria-label="Cerrar"
              className="btn-icon absolute right-3 top-3 z-10 bg-Surface sm:right-4 sm:top-4"
              onClick={ ClearModal }
            >
              <Icon name="close" />
            </button>
            <ProductDetail product={ selectedProduct } />
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  );
};
