
// Deben coincidir con los enum de Serendipia-backend/models/ClothesModel.js
export const CATEGORIES = ['Remeras', 'Buzos', 'Pantalones', 'Camperas'];
export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const getCategoryPath = ( category ) => `/categoria/${ category.toLowerCase() }`;

export const getCategoryFromSlug = ( slug = '' ) =>
    CATEGORIES.find( category => category.toLowerCase() === slug.toLowerCase() );

const priceFormatter = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    trailingZeroDisplay: 'stripIfInteger',    // $ 18.500 pero $ 51.999,50
});

export const formatPrice = ( price ) => priceFormatter.format( price ?? 0 );
