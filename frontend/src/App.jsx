import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import BookTable from './pages/BookTable';
import Admin from './pages/Admin';
import ReviewSection from './components/ReviewSection';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/book-table" element={<BookTable />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
          <ReviewSection />
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
