import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore, useForm } from '../../hooks';
import { AuthLayout } from '../components/AuthLayout';
import { TextField } from '../components/TextField';


const registerFormFields = {
    registerName:      '',
    registerEmail:     '',
    registerPassword:  '',
    registerPassword2: '',
}

const PASSWORD_RULES = 'Mínimo 8 caracteres, con mayúscula, minúscula, número y un símbolo.';

// Mismas reglas que Serendipia-backend/routes/auth.js
const isStrongPassword = ( value ) =>
    value.length >= 8 && [ /[A-Z]/, /[a-z]/, /[0-9]/, /[\W_]/ ].every( rule => rule.test( value ) );

const formValidations = {
    registerPassword:  [ isStrongPassword, PASSWORD_RULES ],
    registerPassword2: [ ( value, form ) => value === form.registerPassword, 'Las contraseñas deben coincidir.' ],
}

export const RegisterPage = () => {

    const { startRegister } = useAuthStore();
    const [ isSubmitting, setIsSubmitting ] = useState( false );
    const [ wasSubmitted, setWasSubmitted ] = useState( false );

    const { 
        registerName,
        registerEmail,
        registerPassword,
        registerPassword2,
        registerPasswordValid,
        registerPassword2Valid,
        isFormValid,
        onInputChange 
    } = useForm( registerFormFields, formValidations );

    const onSubmit = async( event ) => {
      event.preventDefault();

      setWasSubmitted( true );
      if ( !isFormValid ) return;

      setIsSubmitting( true );
      await startRegister({ name: registerName, email: registerEmail, password: registerPassword });
      setIsSubmitting( false );
    }

    return (
      <AuthLayout title="Crear cuenta">
        <form onSubmit={ onSubmit } className="space-y-5">
          <TextField
            label="Nombre"
            type="text"
            name="registerName"
            autoComplete="name"
            value={ registerName }
            onChange={ onInputChange }
          />
          <TextField
            label="Correo"
            type="email"
            name="registerEmail"
            autoComplete="email"
            value={ registerEmail }
            onChange={ onInputChange }
          />
          <TextField
            label="Contraseña"
            type="password"
            name="registerPassword"
            autoComplete="new-password"
            hint={ PASSWORD_RULES }
            error={ wasSubmitted ? registerPasswordValid : null }
            value={ registerPassword }
            onChange={ onInputChange }
          />
          <TextField
            label="Repetir contraseña"
            type="password"
            name="registerPassword2"
            autoComplete="new-password"
            error={ wasSubmitted ? registerPassword2Valid : null }
            value={ registerPassword2 }
            onChange={ onInputChange }
          />
          <button type="submit" className="btn btn-primary w-full" disabled={ isSubmitting }>
            { isSubmitting ? 'Creando cuenta...' : 'Crear cuenta' }
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-Gray">
          ¿Ya tenés cuenta? <Link to="/auth/login" className="font-medium text-Pink underline underline-offset-4 hover:text-White">Ingresá</Link>
        </p>
      </AuthLayout>
    )
}
