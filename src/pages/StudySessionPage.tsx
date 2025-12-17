import { useParams, useNavigate } from 'react-router-dom';
import { flashcards } from '../data/flashcards';
import { Flashcard } from '../components/Flashcard';

export const StudySessionPage = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();

  const categoryCards = flashcards.filter(card => card.category === category);

  if (categoryCards.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Category not found</h2>
        <button onClick={() => navigate('/study')}>Back to Categories</button>
      </div>
    );
  }

  // For Phase 2 (first 2 features), we just need to display a card.
  // We'll display the first one for now.
  const currentCard = categoryCards[0];

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1 style={{ textTransform: 'capitalize' }}>{category} Study</h1>
      
      <div style={{ margin: '2rem 0' }}>
        <Flashcard 
          spanish={currentCard.spanish} 
          english={currentCard.english} 
        />
      </div>

      <button 
        onClick={() => navigate('/study')}
        style={{ marginTop: '2rem', backgroundColor: 'transparent', border: '1px solid currentColor' }}
      >
        Exit Session
      </button>
    </div>
  );
};

