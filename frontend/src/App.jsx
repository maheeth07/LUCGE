import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GenerateKey from './components/GenerateKey';
import Docs from './components/Docs';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#ffffff',
            color: '#000000',
            borderRadius: '12px',
            padding: '14px 24px',
            fontFamily: 'var(--sans)',
            fontWeight: 500,
            fontSize: '14px',
            boxShadow: '0 4px 12px rgba(255,255,255,0.1)'
          }
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <GenerateKey />
        <Docs />
      </main>
      <Footer />
    </div>
  );
}

export default App;
