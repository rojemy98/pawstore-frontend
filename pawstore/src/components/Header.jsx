import '../styles/header.css';

function Header({ onNavigate, currentPage }) {
  return (
    <header>
      <h1>PawStore</h1>

      <nav>
        <button
          className={currentPage === 'home' ? 'active' : ''}
          onClick={() => onNavigate('home')}
        >
          Inicio
        </button>

        <button
          className={
            currentPage === 'products' || currentPage === 'detail'
              ? 'active'
              : ''
          }
          onClick={() => onNavigate('products')}
        >
          Productos
        </button>

        <button
          className={currentPage === 'contact' ? 'active' : ''}
          onClick={() => onNavigate('contact')}
        >
          Contacto
        </button>
      </nav>
    </header>
  );
}

export default Header;
