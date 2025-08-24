import React, { useState, useRef } from 'react';
import Draggable from 'react-draggable';

const Flashcard = ({ question, answer, initialPos }) => {
  const [flipped, setFlipped] = useState(false);
  const positionRef = useRef({x: 0, y: 0});

  const handleDragStart = (e, data) => {
    positionRef.current = {x: data.x, y: data.y};
  };

  const handleDragStop = (e, data) => {
    const startPos = positionRef.current;
    const deltaX = Math.abs(data.x - startPos.x);
    const deltaY = Math.abs(data.y - startPos.y);

    // Jika tidak ada pergerakan signifikan, anggap sebagai klik
    if (deltaX < 5 && deltaY < 5) {
      setFlipped(!flipped);
    }
  };

  return (
    <Draggable 
      defaultPosition={initialPos} 
      bounds=".app-container"
      onStart={handleDragStart}
      onStop={handleDragStop}
    >
      <div 
        className={`card ${flipped ? 'flipped' : ''}`}
        style={{cursor: 'grab'}}
      >
        <div className="card-inner">
          <div className="card-front">
            <p>{question}</p>
          </div>
          <div className="card-back">
            <p>{answer}</p>
          </div>
        </div>
      </div>
    </Draggable>
  );
};

export default Flashcard;
