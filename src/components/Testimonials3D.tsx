import React, { useEffect } from 'react';

// Costanti per lo script e la classe del widget
const ELFSIGHT_SCRIPT_SRC = "https://elfsightcdn.com/platform.js";
const WIDGET_CLASS_NAME = "elfsight-app-c4665f44-05f7-4d90-b118-deb134f037f7";

function App() {
  useEffect(() => {
    // Funzione per caricare lo script
    const loadElfsightScript = () => {
      // 1. Controlla se lo script è già nel DOM
      const existingScript = document.querySelector(`script[src="${ELFSIGHT_SCRIPT_SRC}"]`);

      if (!existingScript) {
        // 2. Crea il nuovo elemento script
        const script = document.createElement('script');
        script.src = ELFSIGHT_SCRIPT_SRC;
        script.async = true;
        
        // 3. Aggiunge lo script al corpo del documento
        document.body.appendChild(script);
        
        console.log("Elfsight platform script loaded.");
      }
    };
    
    loadElfsightScript();
    
  }, []); // Eseguito solo una volta al montaggio del componente principale.

  // Correzione: Il componente deve restituire un singolo elemento genitore.
  // Inoltre, i tag <br> in JSX devono essere auto-chiudenti (<br />).
  return (
    // Utilizziamo un Fragment React (<>) per avvolgere gli elementi senza aggiungere un div extra.
    <> 
      <div className="main-container">
        {/* Correzione: i tag <br> in JSX devono essere <br /> */}
        <br /> 
        
        {/* Il contenitore del widget Google Reviews */}
        <div 
          className={WIDGET_CLASS_NAME} 
          data-elfsight-app-lazy
        />
        
      </div>
      {/* Correzione: i tag <br> in JSX devono essere <br /> */}
      <br />
    </>
  );
}

export default App;
// Se stai usando Create React App, potresti volerlo includere in index.js
// o mantenere l'export default App;