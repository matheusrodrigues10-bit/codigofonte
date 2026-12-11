import './App.css'

import { useState } from 'react'

import Pageone from './pages/pageone'
import Pagetwo from './pages/pagetwo'
import Hud from './components/Hud'

function App() {
  const [pagina, setPagina] = useState(1);

  let conteudo;

  switch (pagina) {
    case 1:
      conteudo = (
        <Pageone />
      );
      break;

    case 2:
      conteudo = (
        <Pagetwo />
      );
      break;
  }

  return (

    <div>
      <Hud pagina={pagina} setPagina={setPagina} />
      {conteudo}
    </div>
  );
}

export default App
