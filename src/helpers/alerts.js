import Swal from 'sweetalert2';

const alert = Swal.mixin({
    background: '#2b2b2b',
    color: '#f5f5f5',
    buttonsStyling: false,
    customClass: {
        actions: 'gap-3',
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-secondary',
    },
    confirmButtonText: 'Entendido',
});

export const showError = ( title, text ) => alert.fire({ title, text, icon: 'error' });

export const showToast = ( title ) => alert.fire({
    title,
    icon: 'success',
    toast: true,
    position: 'bottom-end',
    timer: 2500,
    showConfirmButton: false,
});

export const confirmDelete = async( title, text ) => {
    const { isConfirmed } = await alert.fire({
        title,
        text,
        icon: 'warning',
        showCancelButton: true,
        focusCancel: true,
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        customClass: {
            actions: 'gap-3',
            confirmButton: 'btn btn-danger',
            cancelButton: 'btn btn-secondary',
        },
    });

    return isConfirmed;
}

// Mensaje que manda el backend o, si no hubo respuesta, uno genérico de conexión
export const getErrorMessage = ( error, fallback ) => {
    if ( error?.response ) return error.response.data?.msg || fallback;
    return 'No pudimos conectar con el servidor. Probá de nuevo en unos segundos.';
}
