import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import { useState } from 'react';
import './App.css'
import Listagem from './pages/ListagemPaises.jsx'
import Header from './components/Header.jsx'
import Gerencia from './pages/GerenciaPaises.jsx'
import Detalhes from './pages/DetalhesPaises.jsx';

function App() {

  const [busca, setBusca] = useState("");

  return (
    <Router>
      <div className='app'>
        <Header busca={busca} setBusca={setBusca}/>
        <div className='content'>
          <Routes>
            <Route path="/" element={<Listagem busca={busca}/>} />
            <Route path="/gerencia" element={<Gerencia busca={busca}/>} />
            <Route path="/pais/:id" element={<Detalhes />} />
          </Routes>
        </div>
        <footer className='footer'>
          <p>
            Desenvolvido por Adryan Costa Silva
          </p>
        </footer>
      </div>
    </Router>
  )
}

export default App;
