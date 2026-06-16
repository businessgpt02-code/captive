import React from 'react';
import Navbar from './components/Navbar';
import CursorEffect from './components/CursorEffect';
import Hero from './components/Hero';
import WhatToExpect from './components/WhatToExpect';
import SeizeTheMoment from './components/SeizeTheMoment';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <CursorEffect />
      <Navbar />
      <main>
        <Hero />
        <WhatToExpect />
        <SeizeTheMoment />
      </main>
      <Footer />
    </>
  );
}

export default App;
