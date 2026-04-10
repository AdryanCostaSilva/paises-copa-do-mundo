import '../styles/CardPaisGerenciaStyle.css'

function CardGerencia(props){

    return (
        <>
            <div className="cardGerencia" onClick={() => {props.onClickCard(props.pais)}}>
                
                <div className='infGerencia'>
                    <img src={`https://flagcdn.com/w320/${props.pais.sigla.toLowerCase()}.png`} alt="bandeira" />
                    <h2>{props.pais.nome}</h2>
                </div>
                <div className='editDel'>
                    <button className='editar' onClick={(e) => { e.stopPropagation(); props.onEditar(props.pais); }}> Editar </button>
                    <button className='deletar' onClick={(e) => { e.stopPropagation(); props.onDeletar(props.pais.id); }}> Deletar </button>
                </div>
            </div>
        </>
    )
}

export default CardGerencia;