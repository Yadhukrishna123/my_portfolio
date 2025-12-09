import React from "react";
import './App.css'
import Header from "./assets/Components/Header/Header";
import Hero from "./assets/Components/Hero/Hero";
import About from "./assets/Components/About/About";
import Services from "./assets/Components/Service/Services";
import Contact from "./assets/Components/Contact/Contact";
import Footer from "./assets/Components/Footer/Footer";
import PortFolio from "./assets/Components/PortfolioPage/PortFolio";

function App() {

  return (
  <div>
     <Header/>
     <Hero/>
     <About/>
     <Services/>
     <PortFolio/>
     <Contact/>
     <Footer/>
    </div>
  )
}

export default App
