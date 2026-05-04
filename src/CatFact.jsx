
const CatFact = ({ fact, loading, error, onRefresh }) => {
  return (
    <div className="fact-card">
      {loading ? (
        <div className="loading-container">
          <p>Buscando uma curiosidade miau-tástica...</p>
        </div>
      ) : error ? (
        <div className="error-container">
          <p className="error-message">{error}</p>
        </div>
      ) : (
        <div className="fact-content">
          <p className="fact-text">"{fact}"</p>
        </div>
      )}
      
      <button 
        className="refresh-button" 
        onClick={onRefresh} 
        disabled={loading}
      >
        {loading ? 'Carregando...' : 'Nova Curiosidade'}
      </button>
    </div>
  );
};

export default CatFact;
