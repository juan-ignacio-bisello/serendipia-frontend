import PropTypes from 'prop-types';

export const productPropType = PropTypes.shape({
  _id: PropTypes.string,
  name: PropTypes.string,
  description: PropTypes.string,
  price: PropTypes.number,
  stock: PropTypes.number,
  category: PropTypes.string,
  size: PropTypes.string,
  images: PropTypes.arrayOf( PropTypes.shape({ url: PropTypes.string }) ),
});
