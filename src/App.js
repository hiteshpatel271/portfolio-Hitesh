import logo from './logo.svg';
import './App.css';
import Hero from './component about/Hero/Hero';
import Navbar from './component about/Navbar/Navbar';
import About from './component about/About/About';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Contact from './component about/Contact/Contact';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Hero />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />}/>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
