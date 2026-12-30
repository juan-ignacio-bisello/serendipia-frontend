import { useState } from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const ProductImage = ({ src, alt, className = '' }) => {

  const [ failedSrc, setFailedSrc ] = useState( null );

  if ( !src || failedSrc === src ) {
    return (
      <div role="img" aria-label={ `${ alt } (sin foto)` } className={ `flex items-center justify-center bg-Line/40 text-Gray/50 ${ className }` }>
        <Icon name="shirt" className="h-1/3 w-1/3" />
      </div>
    );
  }

  return (
    <img
      src={ src }
      alt={ alt }
      loading="lazy"
      className={ `object-cover ${ className }` }
      onError={ () => setFailedSrc( src ) }
    />
  );
};

ProductImage.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
};
