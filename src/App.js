import logo from './logo.svg';
import './App.css';
import Hero from './component/Hero/Hero';
import Navbar from './component/Navbar/Navbar';
import About from './component/About/About';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Contact from './component/Contact/Contact';
import Work from './component/Work/Work';
import Footer from './component/Footer/Footer';
// import User from '../../my-app/src/component/User/User';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Hero />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />}/>
        <Route path='/Work' element={<Work />}/>
        {/* <Route path='/' element={<User />}/> */}
        
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
