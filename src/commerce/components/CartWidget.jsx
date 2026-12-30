import { useSelector } from 'react-redux';
import { Icon } from './Icon';

export const CartWidget = () => {

  const { counter } = useSelector( state => state.ui );

  return (
    <div
      role="status"
      aria-label={ `Carrito: ${ counter } ${ counter === 1 ? 'producto' : 'productos' }` }
      className="relative flex h-11 w-11 items-center justify-center"
    >
      <Icon name="cart" />
      { counter > 0 && (
        <span className="absolute right-0 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-Lime px-1 text-xs font-bold text-Black">
          { counter > 99 ? '99+' : counter }
        </span>
      )}
    </div>
  )
}
