import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { CATEGORIES, getCategoryPath } from '../../helpers';

const links = [
  { to: '/', label: 'Todo' },
  ...CATEGORIES.map( category => ({ to: getCategoryPath( category ), label: category }) ),
];

export const CategoryNav = ({ className = '' }) => (
  <nav aria-label="Categorías" className={ `flex gap-2 ${ className }` }>
    { links.map( ({ to, label }) => (
      <NavLink
        key={ to }
        to={ to }
        end
        className={ ({ isActive }) => `chip ${ isActive ? 'chip-active' : '' }` }
      >
        { label }
      </NavLink>
    ))}
  </nav>
);

CategoryNav.propTypes = { className: PropTypes.string };
