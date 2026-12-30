import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { onLoadingProducts, onProductsError, removeProduct, setProducts } from '../store';
import serendipiaApi from '../api';

// Identifica el último pedido de listado: si llega una respuesta vieja, se descarta
let lastRequestId = 0;


export const useProductStore = () => {

    const { clothes, status } = useSelector( state => state.product );
    const dispatch = useDispatch();

    const loadProducts = useCallback( async( url ) => {

        const requestId = ++lastRequestId;
        dispatch( onLoadingProducts() );

        try {
            const { data } = await serendipiaApi.get( url );
            if ( requestId === lastRequestId ) dispatch( setProducts( data.clothes || [] ) );
        } catch (error) {
            console.error('Error loading products:', error);
            if ( requestId === lastRequestId ) dispatch( onProductsError() );
        }
    }, [dispatch]);

    const startLoadingProducts = useCallback(
        () => loadProducts('/clothes'),
        [loadProducts]
    );

    const startLoadingProductsByCategory = useCallback(
        ( category ) => loadProducts(`/clothes/category/${ category }`),
        [loadProducts]
    );

    // Las siguientes propagan el error para que cada pantalla decida cómo mostrarlo
    const startLoadingProductById = useCallback( async( id ) => {
        const { data } = await serendipiaApi.get(`/clothes/${ id }`);
        return data;
    }, []);

    const startSavingProduct = async( product, imageFiles, id ) => {

        const formData = new FormData();

        for ( const [ field, value ] of Object.entries( product ) ) {
            formData.append( field, value );
        }
        imageFiles.forEach( file => formData.append( 'images', file ) );

        if ( id ) {
            await serendipiaApi.put(`/clothes/${ id }`, formData );
        } else {
            await serendipiaApi.post( '/clothes', formData );
        }
    }

    const startDeletingProduct = async( id ) => {
        await serendipiaApi.delete(`/clothes/${ id }`);
        dispatch( removeProduct( id ) );
    }


    return {
        //* properties
        clothes,
        status,

        //* methods
        startDeletingProduct,
        startLoadingProducts,
        startLoadingProductById,
        startLoadingProductsByCategory,
        startSavingProduct,
    }
}
