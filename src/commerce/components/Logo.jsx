import { Link } from 'react-router-dom';

export const Logo = () => {
  return (
    <Link to="/" className="block h-14 w-28 shrink-0 overflow-hidden md:h-16 md:w-32">
      {/* logo.jpg es cuadrado y con mucho margen: se recorta para que se lea el nombre */}
      <img className="h-full w-full scale-125 object-cover object-[50%_62%]" src="/logo.jpg" alt="Serendipia, ir al inicio" />
    </Link>
  )
}
