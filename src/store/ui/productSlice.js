import { createSlice } from '@reduxjs/toolkit';

export const productSlice = createSlice({
    name: 'product',
    initialState: {
        clothes: [],
        status: 'loading',    // loading -- ready -- error
      },
      reducers: {
        onLoadingProducts: ( state ) => {
          state.clothes = [];
          state.status = 'loading';
        },
        setProducts: ( state, { payload } ) => {
          state.clothes = payload;
          state.status = 'ready';
        },
        onProductsError: ( state ) => {
          state.clothes = [];
          state.status = 'error';
        },
        removeProduct: ( state, { payload } ) => {
          state.clothes = state.clothes.filter( product => product._id !== payload );
        }
      }
});


// Action creators are generated for each case reducer function
export const { onLoadingProducts, setProducts, onProductsError, removeProduct } = productSlice.actions;
