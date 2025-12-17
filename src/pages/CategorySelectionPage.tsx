import { useNavigate } from 'react-router-dom';
import { flashcards } from '../data/flashcards';

export const CategorySelectionPage = () => {
  const navigate = useNavigate();

  // Extract unique categories
  const categories = Array.from(new Set(flashcards.map(card => card.category)));

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>Select a Category</h1>
      <p>Choose a topic to start studying.</p>
      
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '1rem', 
        maxWidth: '300px', 
        margin: '2rem auto' 
      }}>
        {categories.map(category => (
          <button 
            key={category}
            onClick={() => navigate(`/study/${category}`)}
            style={{ textTransform: 'capitalize' }}
          >
            {category}
          </button>
        ))}
      </div>
      
      <button 
        onClick={() => navigate('/')}
        style={{ marginTop: '2rem', backgroundColor: 'transparent', border: '1px solid currentColor' }}
      >
        ← Back to Home
      </button>
    </div>
  );
};
