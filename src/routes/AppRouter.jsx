import { useEffect } from 'react';
import { Navigate, Routes, Route, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { AdminRoutes, HomePage, Navbar, NotFoundPage, ProductCategoryPage, ProductModal, ProductPage } from '../commerce';
import { AuthRoutes } from '../auth';
import { useAuthStore } from '../hooks';
import { PageSEO } from './PageSEO';
import { PrivateRoute } from './PrivateRoute';

// La URL anterior de categorías sigue funcionando
const OldCategoryRedirect = () => {
    const { category } = useParams();
    return <Navigate to={ `/categoria/${ category.toLowerCase() }` } replace />;
};

export const AppRouter = () => {

    const location = useLocation();
    const { checkAuthToken } = useAuthStore();
    
    useEffect(() => {
      checkAuthToken();
    }, [checkAuthToken]);

    useEffect(() => {
      window.scrollTo( 0, 0 );
    }, [location.pathname]);

    // El panel de administración conserva su estado al navegar entre sus secciones
    const routesKey = location.pathname.startsWith('/product/admin') ? 'admin' : location.pathname;

    return (
        <HelmetProvider>
            <MotionConfig reducedMotion="user">
                <Navbar />
                <ProductModal />

                <main className="mx-auto max-w-screen-2xl px-4 pb-16 pt-10 sm:px-6">
                    <AnimatePresence mode='wait'>
                        <Routes location={location} key={routesKey}>

                            {/* ------------------- RUTAS PUBLICAS ------------------- */}

                            <Route 
                                path="/" 
                                element={
                                    <>
                                        <PageSEO 
                                            title="Serendipia | Tienda de ropa online"
                                            description="Remeras, buzos, pantalones y camperas. Mirá los modelos, talles y precios disponibles en Serendipia."
                                        />
                                        <HomePage />
                                    </>
                                } 
                            />

                            <Route path="/productos" element={ <Navigate to="/" replace /> } />
                            <Route path="/categoria/:category" element={ <ProductCategoryPage /> } />
                            <Route path="/product/category/:category" element={ <OldCategoryRedirect /> } />
                            <Route path="/producto/:id" element={ <ProductPage /> } />

                            <Route 
                                path="/auth/*" 
                                element={
                                    <>
                                        <PageSEO 
                                            title="Ingresar o registrarse | Serendipia"
                                            description="Ingresá a tu cuenta de Serendipia o creá una nueva."
                                        />
                                        <AuthRoutes />
                                    </>
                                }
                            />

                            <Route path="*" element={ <NotFoundPage /> } />

                            {/* ------------------- RUTA PRIVADA ------------------- */}

                            <Route 
                                path="/product/admin/*" 
                                element={
                                    <PrivateRoute>
                                        <PageSEO 
                                            title="Panel de administración | Serendipia"
                                            description="Gestión de productos."
                                            noIndex={true}
                                        />
                                        <AdminRoutes />
                                    </PrivateRoute>
                                }
                            />

                        </Routes>
                    </AnimatePresence>
                </main>
            </MotionConfig>
        </HelmetProvider>
    );
};
