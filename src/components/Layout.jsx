import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import CartDrawer from './CartDrawer.jsx';

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">Перейти к основному содержимому</a>
      <Header />
      <main id="main" className="main-content">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}