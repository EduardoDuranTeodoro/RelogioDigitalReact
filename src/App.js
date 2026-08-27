import React, { useState } from 'react';
import RelogioDigital from './components/RelogioDigital.js';
import './App.css';

function App() {
  const [exibirRelogio, setExibirRelogio] = useState(true);

  return (
    <div className="app-container">
      <h1 className="titulo">O Blueprint do React: Ciclo de Vida</h1>

      <button 
        className={`btn-toggle ${!exibirRelogio ? 'montar' : ''}`}
        onClick={() => setExibirRelogio(!exibirRelogio)}
      >
        {exibirRelogio ? 'Desmontar Relógio (Unmount)' : 'Montar Relógio (Mount)'}
      </button>

      {exibirRelogio ? (
        <div className="relogio-card">
          <RelogioDigital />
        </div>
      ) : (
        <div className="mensagem-desmontado">
          <p>O componente foi removido do DOM (Desmontado).</p>
          <small>A função de limpeza do <code>useEffect</code> cancelou o <code>setInterval</code> para evitar vazamento de memória.</small>
        </div>
      )}
    </div>
  );
}

export default App;