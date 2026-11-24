import { useState } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';

import products from './data/products.json';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const [selectedProduct, setSelectedProduct] = useState(null);

  function handleNavigation(page) {
    setCurrentPage(page);

    setSelectedProduct(null);
  }

  function handleViewDetails(product) {
    setSelectedProduct(product);

    setCurrentPage('detail');
  }

  return (
    <>
      <Header onNavigate={handleNavigation} currentPage={currentPage} />

      <main>
        {currentPage === 'home' && <Home onNavigate={handleNavigation} />}

        {currentPage === 'products' && (
          <ProductList products={products} onViewDetails={handleViewDetails} />
        )}

        {currentPage === 'detail' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onNavigate={handleNavigation}
          />
        )}

        {currentPage === 'contact' && (
          <section id="contacto">
            <h2>Contacto</h2>
            <p>
              Gracias por visitar PawStore. Estamos aquí para ayudarte con tus
              mascotas.
            </p>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
