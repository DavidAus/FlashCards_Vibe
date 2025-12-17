import { useState } from 'react';
import './Flashcard.css';

interface FlashcardProps {
  spanish: string;
  english: string;
}

export const Flashcard = ({ spanish, english }: FlashcardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className={`flashcard-container ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <h2>{spanish}</h2>
          <p className="hint">(Click to flip)</p>
        </div>
        <div className="flashcard-back">
          <h2>{english}</h2>
        </div>
      </div>
    </div>
  );
};

