import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import Delivery from './pages/Delivery.jsx';
import Contacts from './pages/Contacts.jsx';
import Quiz from './pages/Quiz.jsx';
import Builder from './pages/Builder.jsx';
import CardViewer from './pages/CardViewer.jsx';
import Calendar from './pages/Calendar.jsx';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/calendar" element={<Calendar />} />
        </Route>
        <Route path="/card/:token" element={<CardViewer />} />
      </Routes>
    </>
  );
}