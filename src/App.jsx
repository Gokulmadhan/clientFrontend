import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Database from './Pages/Database';
import Clients from './Pages/Clients';
import Navbar from './components/Navbar';
import EditClient from './Pages/EditClient';
import Home from './Pages/Home';


const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/'  element={<Home />} />
        <Route path="/database" element={<Database />} />
        <Route path="/clients" element={<Clients />} />
         <Route path="/edit/:id" element={<EditClient />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
