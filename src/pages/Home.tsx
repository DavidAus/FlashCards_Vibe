import { useNavigate } from 'react-router-dom';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>Spanish Flashcards</h1>
      <p>Select a mode to begin learning!</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '300px', margin: '2rem auto' }}>
        <button 
          onClick={() => navigate('/study')}
          style={{ backgroundColor: '#3b82f6', color: 'white' }}
        >
          📚 Study Mode
        </button>
        
        <button 
          onClick={() => navigate('/quiz')}
          style={{ backgroundColor: '#10b981', color: 'white' }}
        >
          📝 Quiz Mode
        </button>
        
        <button 
          onClick={() => navigate('/stats')}
          style={{ backgroundColor: '#8b5cf6', color: 'white' }}
        >
          📊 Statistics
        </button>
      </div>
    </div>
  );
};

