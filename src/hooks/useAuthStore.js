import { useDispatch, useSelector } from 'react-redux';
import { clearErrorMessage, onLogout, onChecking, onLogin } from '../store';
import serendipiaApi from '../api';
import { getErrorMessage } from '../helpers';
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const saveToken = ( token ) => {
  localStorage.setItem( 'token', token );
  localStorage.setItem( 'token-init-date', new Date().getTime() );
}

const removeToken = () => {
  localStorage.removeItem( 'token' );
  localStorage.removeItem( 'token-init-date' );
}

export const useAuthStore = () => {

  const { status, user, errorMessage } = useSelector( state => state.auth );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const startLogin = async({ email, password }) => {

    dispatch( onChecking() );

    try {
      
      // API call to login
      const { data } = await serendipiaApi.post('/auth', { email, password });
      
      saveToken( data.token );

      dispatch( onLogin({ 
        uid: data.uid,
        name: data.name,
        email: data.email,

        role: data.role ? data.role : 'USER',
        image: data.image ? data.image : null
      }));

      navigate('/');

    } catch (error) {
        const message = getErrorMessage( error, 'No se pudo iniciar sesión' );
        dispatch(onLogout(message));

        setTimeout(() => {
          dispatch(clearErrorMessage());
        }, 1000);
      }

  }

  const startRegister = async({ email, password, name }) => {

    dispatch( onChecking() );

    try {
      
      // API call to register
      const { data } = await serendipiaApi.post('/auth/new', { email, password, name });

      saveToken( data.token );

      dispatch( onLogin({
        uid: data.uid,
        name: data.name,
        email: data.email,
        role: data.role,
        image: data.image ? data.image : null
      }))

      navigate('/');

    } catch (error) {
      const message = getErrorMessage( error, 'Error al registrar usuario' );
      dispatch(onLogout(message));
        
      setTimeout(() => {
        dispatch(clearErrorMessage());
      }, 1000);
    }

  }

  const checkAuthToken = useCallback( async() => {
    
    const token = localStorage.getItem('token');
    if ( !token ) return dispatch( onLogout() );

    try {
      // API call to check token
      const { data } = await serendipiaApi.get('/auth/renew');

      saveToken( data.token );

      dispatch( onLogin({ 
        uid: data.uid,
        name: data.name,
        email: data.email,
        role: data.role,
        image: data.image ? data.image : null
      }));

    } catch (error) {
      // Si el servidor no respondió, el token se conserva para el próximo intento
      if ( error?.response?.status === 401 ) removeToken();
      dispatch( onLogout() );
    }
  }, [dispatch]);

  const startLogout = () => {
    removeToken();
    dispatch( onLogout() );
    navigate('/');
  }


  return { 
    //* Properties
    status, 
    user, 
    errorMessage,

    //* Method
    startLogin,
    startRegister,
    checkAuthToken,
    startLogout,
  }
}
