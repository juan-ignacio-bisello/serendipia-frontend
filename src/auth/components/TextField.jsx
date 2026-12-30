import PropTypes from 'prop-types';

export const TextField = ({ label, name, hint, error, ...inputProps }) => {

  const message = error || hint;

  return (
    <div>
      <label htmlFor={ name } className="label">{ label }</label>
      <input
        id={ name }
        name={ name }
        className="field"
        aria-invalid={ !!error }
        aria-describedby={ message ? `${ name }-message` : undefined }
        required
        { ...inputProps }
      />
      { message && (
        <p id={ `${ name }-message` } className={ `mt-1.5 text-sm ${ error ? 'text-Danger' : 'text-Gray' }` }>{ message }</p>
      )}
    </div>
  );
};

TextField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  hint: PropTypes.string,
  error: PropTypes.string,
};
