import '../styles/CardPaisStyle.css'
import { useNavigate } from 'react-router-dom';

function Card(props){
    const navigate = useNavigate();

    return (
        <>
            <div className="card" onClick={() => navigate(`/pais/${props.pais.id}`)}>
                <img src={`https://flagcdn.com/w320/${props.pais.sigla.toLowerCase()}.png`} alt="bandeira" />
                <div className='inf'>
                    <h2>{props.pais.nome}</h2>
                    <p><strong>População:</strong> {props.pais.populacao}</p>
                    <p><strong>Ranking Fifa:</strong> {props.pais.ranking_fifa}</p>
                    <p><strong>Titulos:</strong> {props.pais.titulos}</p>
                    <p><strong>Grupo:</strong> {props.pais.grupo_copa_atual}</p>
                </div>
            </div>
        </>
    )
}

export default Card;