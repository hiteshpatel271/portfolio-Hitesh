import logo from './logo.svg';
import './App.css';
import Hero from './component about/Hero/Hero';
import Navbar from './component about/Navbar/Navbar';
import About from './component about/About/About';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Contact from './component about/Contact/Contact';
import Work from './component about/Work/Work';
import Footer from './component about/Footer/Footer';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Hero />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />}/>
        <Route path='/Work' element={<Work />}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
