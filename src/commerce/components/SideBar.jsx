import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuthStore, useUiStore } from '../../hooks';
import { CATEGORIES, getCategoryPath } from '../../helpers';
import { Dialog } from './Dialog';
import { Icon } from './Icon';

const linkClass = 'flex min-h-12 items-center gap-3 rounded-lg px-3 text-lg hover:bg-Surface hover:text-Pink';

export const SideBar = () => {

  const { toggleSideBar, isSideBarOpen } = useUiStore();
  const { status, user, startLogout } = useAuthStore();

  const onLogout = () => {
    toggleSideBar();
    startLogout();
  };

  return (
    <AnimatePresence>
      { isSideBarOpen && (
        <Dialog
          label="Menú"
          onClose={ toggleSideBar }
          className="ml-auto mr-0 h-dvh max-h-none w-72 max-w-[85vw] bg-Black"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <div className="flex min-h-full flex-col p-4">
            <button type="button" className="btn-icon self-end" aria-label="Cerrar menú" onClick={ toggleSideBar }>
              <Icon name="close" />
            </button>

            <nav aria-label="Menú principal" className="mt-2 flex flex-col">
              <Link to="/" className={ linkClass } onClick={ toggleSideBar }>Todo</Link>
              { CATEGORIES.map( category => (
                <Link key={ category } to={ getCategoryPath( category ) } className={ linkClass } onClick={ toggleSideBar }>
                  { category }
                </Link>
              ))}

              <hr className="my-3 border-Line" />

              { user?.role === 'authenticated-ADMIN' && (
                <Link to="/product/admin" className={ linkClass } onClick={ toggleSideBar }>Panel de administración</Link>
              )}

              { status === 'authenticated'
                ? (
                  <button type="button" className={ linkClass } onClick={ onLogout }>
                    <Icon name="logout" /> Cerrar sesión
                  </button>
                )
                : (
                  <Link to="/auth/login" className={ linkClass } onClick={ toggleSideBar }>
                    <Icon name="user" /> Ingresar
                  </Link>
                )
              }
            </nav>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  )
}
