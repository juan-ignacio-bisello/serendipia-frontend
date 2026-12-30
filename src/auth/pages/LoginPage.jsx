import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore, useForm } from '../../hooks';
import { AuthLayout } from '../components/AuthLayout';
import { TextField } from '../components/TextField';


const loginFormFields = {
    loginEmail: '',
    loginPassword: '',
}

export const LoginPage = () => {

    const { startLogin } = useAuthStore();
    const { loginEmail, loginPassword, onInputChange } = useForm( loginFormFields );
    const [ isSubmitting, setIsSubmitting ] = useState( false );

    const onSubmit = async( event ) => {
      event.preventDefault();

      setIsSubmitting( true );
      await startLogin({ email: loginEmail, password: loginPassword });
      setIsSubmitting( false );
    }

    return (
        <AuthLayout title="Ingresar">
            <form onSubmit={ onSubmit } className="space-y-5">
                <TextField
                    label="Correo"
                    type="email"
                    name="loginEmail"
                    autoComplete="email"
                    value={ loginEmail }
                    onChange={ onInputChange }
                />
                <TextField
                    label="Contraseña"
                    type="password"
                    name="loginPassword"
                    autoComplete="current-password"
                    value={ loginPassword }
                    onChange={ onInputChange }
                />
                <button type="submit" className="btn btn-primary w-full" disabled={ isSubmitting }>
                    { isSubmitting ? 'Ingresando...' : 'Ingresar' }
                </button>
                {/* //TODO: GOOGLE AUTHENTICATION */}
            </form>

            <p className="mt-6 text-center text-sm text-Gray">
                ¿No tenés cuenta? <Link to="/auth/register" className="font-medium text-Pink underline underline-offset-4 hover:text-White">Registrate</Link>
            </p>
        </AuthLayout>
    )
}
