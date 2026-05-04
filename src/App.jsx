import { useState, useEffect } from 'react';
import './App.css';
import CatFact from './CatFact';

function App() {
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  const fetchFact = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://meowfacts.herokuapp.com/?lang=por');
      if (!response.ok) {
        throw new Error('Erro ao buscar curiosidade');
      }
      const data = await response.json();
      const newFact = data.data[0];
      
      setFact(newFact);
      
      setHistory(prev => [newFact, ...prev].slice(0, 5));
    } catch (err) {
      setError('Não foi possível carregar uma curiosidade. Tente novamente!');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

 
  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div className="app-container">
      <header>
        <h1>Curious Kat</h1>
        <p>Descubra curiosidades incríveis sobre gatos!</p>
      </header>

      <main>
        <CatFact 
          fact={fact} 
          loading={loading} 
          error={error} 
          onRefresh={fetchFact} 
        />

        {history.length > 0 && (
          <section className="history-section">
            <h3>Últimas Curiosidades:</h3>
            <ul>
              {history.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer>
        <p>Projeto de Conclusão - Aplicação Frontend com React - Davi Magalhães</p>
      </footer>
    </div>
  );
}

export default App;
