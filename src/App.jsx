import { useState, useRef } from 'react';
import Cover from './components/Cover';
import Greeting from './components/Greeting';
import TheVerdict from './components/TheVerdict';
import Countdown from './components/Countdown';
import Wishes from './components/Wishes';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="app-container">
      <Cover onOpen={handleOpen} />
      
      {isOpen && (
        <div ref={contentRef} style={{ paddingBottom: '4rem' }}>
          <Greeting />
          <TheVerdict />
          <Countdown />
          <Wishes />
        </div>
      )}
    </div>
  );
}

export default App;
