import {Link} from 'react-router-dom'
import '../styles/HeaderStyle.css'

function Header({busca, setBusca}){
    return (
        <>
            <div className='header'>
                <div className='search'>
                    <input 
                        type="search"
                        placeholder='Buscar país'
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}/>
                </div>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/gerencia">Gerenciar</Link>
                </nav>
            </div>
        </>
    )
}

export default Header;