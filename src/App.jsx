import React from 'react';
import Flashcard from './Flashcard';
import { flashcards } from './data';
import './App.css';

function App() {
  // Fungsi untuk menghasilkan posisi acak di dalam viewport
  const getRandomPosition = () => {
    const x = Math.floor(Math.random() * (window.innerWidth - 350));
    const y = Math.floor(Math.random() * (window.innerHeight - 250));
    return { x, y };
  };

  return (
    <div className="app-container">
      {flashcards.map((card) => (
        <Flashcard 
          key={card.id} 
          question={card.question} 
          answer={card.answer} 
          initialPos={getRandomPosition()}
        />
      ))}
    </div>
  );
}

export default App;
