import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyKaizen from './components/WhyKaizen';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loading from './components/Loading';
const worldMapUrl = new URL('../assest/map.jpeg', import.meta.url).href;

function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading time for the background image
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 seconds loading time
    
    return () => clearTimeout(timer);
  }, []);
  
  console.log('Map URL:', worldMapUrl); // Debug log
  
  if (isLoading) {
    return <Loading />;
  }
  
  return (
    <div 
      className="min-h-screen app-container dotted-world-map"
      style={{ 
        backgroundColor: '#000',
        minHeight: '100vh'
      }}
    >
      <Header />
      <main className="pt-16">
        <Hero />
        <Services />
        <WhyKaizen />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;