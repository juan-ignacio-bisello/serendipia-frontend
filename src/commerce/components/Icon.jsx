import PropTypes from 'prop-types';

const paths = {
  cart: 'M3 4h2.5l2.2 11h10l2-8H6.3M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20c.8-3.6 4-5.5 8-5.5s7.2 1.9 8 5.5',
  logout: 'M14 4H6v16h8M10 12h11M17.5 8.5 21 12l-3.5 3.5',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  shirt: 'M9 4 3.5 7l2 4L8 10v10h8V10l2.5 1 2-4L15 4a3 3 0 0 1-6 0Z',
};

export const Icon = ({ name, className = 'h-6 w-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={ className }
  >
    <path d={ paths[name] } />
  </svg>
);

Icon.propTypes = {
  name: PropTypes.oneOf( Object.keys( paths ) ).isRequired,
  className: PropTypes.string,
};
