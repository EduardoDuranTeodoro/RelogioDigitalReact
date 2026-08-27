import React, { useState, useEffect } from 'react';

function RelogioDigital() {
  const [hora, setHora] = useState(new Date());

  useEffect(() => {
    // FASE 1: Montagem (Setup) - Inicia o temporizador contínuo
    const timerId = setInterval(() => {
      // FASE 2: Atualização - Altera o estado a cada 1 segundo
      setHora(new Date());
    }, 1000);

    // FASE 3: Desmontagem (Limpeza) - Previne vazamento de memória (Memory Leak)
    return () => {
      clearInterval(timerId);
    };
  }, []); // Array de dependências vazio: roda apenas na montagem

  return (
    <div className="relogio-display">
      {hora.toLocaleTimeString('pt-BR')}
    </div>
  );
}

export default RelogioDigital;