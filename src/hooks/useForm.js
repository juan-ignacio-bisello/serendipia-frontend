import { useEffect, useMemo, useState } from 'react';

// Valores por defecto con referencia estable, para no recalcular en cada render
const emptyObject = {};

export const useForm = ( initialForm = emptyObject, formValidations = emptyObject ) => {
  
    const [ formState, setFormState ] = useState( initialForm );

    useEffect(() => {
        setFormState( initialForm );
    }, [ initialForm ])
    
    const formValidation = useMemo( () => {

        const formCheckedValues = {};
        
        for (const formField of Object.keys( formValidations )) {
            const [ fn, errorMessage ] = formValidations[formField];

            formCheckedValues[`${ formField }Valid`] = fn( formState[formField], formState ) ? null : errorMessage;
        }

        return formCheckedValues;
    }, [ formState, formValidations ])

    const isFormValid = useMemo( () => {

        for (const formValue of Object.keys( formValidation )) {
            if ( formValidation[formValue] !== null ) return false;
        }

        return true;
    }, [ formValidation ])


    const onInputChange = ({ target }) => {
        const { name, value } = target;
        setFormState({
            ...formState,
            [ name ]: value
        });
    }

    const onResetForm = () => {
        setFormState( initialForm );
    }



    return {
        ...formState,
        formState,
        onInputChange,
        onResetForm,

        ...formValidation,
        isFormValid
    }
}