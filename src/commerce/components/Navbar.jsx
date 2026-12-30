import { Link } from 'react-router-dom';
import { useAuthStore, useUiStore } from '../../hooks';
import { CartWidget } from './CartWidget';
import { CategoryNav } from './CategoryNav';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { SideBar } from './SideBar';

// Borde chorreado, como el slime del logo
const Drip = () => (
  <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full h-5 w-full text-Lime">
    <defs>
      <pattern id="drip" width="240" height="20" patternUnits="userSpaceOnUse">
        <path
          fill="currentColor"
          d="M0 0H240V3C232 3 230 5 228 9C226 14 218 14 216 9C214 5 210 3 200 3C188 3 187 8 186 13C185 20 175 20 174 13C173 8 172 3 160 3C146 3 146 6 143 8C140 10 136 10 133 8C130 6 128 3 116 3C102 3 101 7 100 11C98 17 89 17 87 11C86 7 84 3 70 3C56 3 56 5 53 7C50 8 47 8 44 7C41 5 40 3 32 3C24 3 23 8 22 12C20 18 12 18 11 12C10 8 8 3 0 3Z"
        />
      </pattern>
    </defs>
    <rect width="100%" height="20" fill="url(#drip)" />
  </svg>
);

export const Navbar = () => {

  const { status, user, startLogout } = useAuthStore();
  const { toggleSideBar } = useUiStore();

  const isAdmin = user?.role === 'authenticated-ADMIN';

  return (
    <>
      <header className="sticky top-0 z-30 bg-Black">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <Logo />

          <CategoryNav className="hidden md:flex" />

          <div className="flex items-center gap-1">
            <div className="hidden items-center gap-1 md:flex">
              { isAdmin && <Link to="/product/admin" className="btn btn-secondary">Admin</Link> }

              { status === 'authenticated'
                ? (
                  <button type="button" className="btn-icon" aria-label="Cerrar sesión" title="Cerrar sesión" onClick={ startLogout }>
                    <Icon name="logout" />
                  </button>
                )
                : (
                  <Link to="/auth/login" className="btn-icon" aria-label="Ingresar" title="Ingresar">
                    <Icon name="user" />
                  </Link>
                )
              }
            </div>

            <CartWidget />

            <button type="button" className="btn-icon md:hidden" aria-label="Abrir menú" onClick={ toggleSideBar }>
              <Icon name="menu" />
            </button>
          </div>
        </div>
        <Drip />
      </header>

      <SideBar />
    </>
  )
}
