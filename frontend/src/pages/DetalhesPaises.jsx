import { useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import '../styles/DetalhesPaisesStyle.css'

function Detalhes(){
    const {id} = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3000/paises/${id}`)
            .then(res => res.json())
            .then(setData);
    }, [id]);

    if (!data) return <p>Carregando...</p>;

    return (
        <div className='main'>
            <div className='esquerda'>
                <h1>{data.nome.toUpperCase()} - {data.sigla}</h1>
                <img src={`https://flagcdn.com/w320/${data.sigla.toLowerCase()}.png`} alt="bandeira" />
            </div>
            <div className='direita '>
                <div className='identificacao'>
                    <h2>Identificação</h2>
                    <p><strong>Sigla:</strong> {data.sigla}</p>
                    <p><strong>Continente:</strong> {data.continente}</p>
                    <p><strong>Região:</strong> {data.regiao}</p>
                    <p><strong>Capital:</strong> {data.capital}</p>
                </div>
                <div className='geografia'>
                    <h2>Geografia</h2>
                    <p><strong>Área (km²):</strong> {data.area_km2}</p>
                    <p><strong>Fuso Horário:</strong> {data.fuso_horario}</p>
                    <p><strong>Latitude:</strong> {data.latitude}</p>
                    <p><strong>Longitude:</strong> {data.longitude}</p>
                </div>
                <div className='copaAtual'>
                    <h2>Copa Atual</h2>
                    <p><strong>Grupo:</strong> {data.grupo_copa_atual}</p>
                    <p><strong>Estadio Principal:</strong> {data.estadio_principal}</p>
                    <p><strong>Capacidade do Estádio:</strong> {data.capacidade_estadio}</p>
                </div>
                <div className='historicoCopa'>
                    <h2>Histórico Na Copa</h2>
                    <p><strong>Confederação:</strong> {data.confederacao}</p>
                    <p><strong>Ranking FIFA:</strong> {data.ranking_fifa}</p>
                    <p><strong>Copas Participadas:</strong> {data.copas_participadas}</p>
                    <p><strong>Titulos:</strong> {data.titulos}</p>
                    <p><strong>Melhor Resultado:</strong> {data.melhor_resultado}</p>
                    <p><strong>Primeira Participação:</strong> {data.primeira_participacao}</p>
                    <p><strong>Ultima Participação:</strong> {data.ano_ultima_participacao}</p>
                    <p><strong>Histórico de Vitórias:</strong> {data.vitorias_historico}</p>
                    <p><strong>Histórico de Empates:</strong> {data.empates_historico}</p>
                    <p><strong>Histórico de Derrotas:</strong> {data.derrotas_historico}</p>
                    <p><strong>Gols Marcados:</strong> {data.gols_marcados_historico}</p>
                    <p><strong>Gols Sofridos:</strong> {data.gols_sofridos_historico}</p>
                    <p><strong>Artilheiro Histórico:</strong> {data.artilheiro_historico}</p>
                </div>
                <div className='dadosDemograficos'>
                    <h2>Dados Demográficos</h2>
                    <p><strong>População:</strong> {data.populacao}</p>
                    <p><strong>Idioma:</strong> {data.idioma}</p>
                    <p><strong>Moeda:</strong> {data.moeda}</p>
                    <p><strong>Código do Telefone:</strong> {data.codigo_telefone}</p>
                    <p><strong>PIB (bilhões):</strong> {data.pib_bilhoes}</p>
                </div>
                <div className='selecaoAtual'>
                    <h2>Seleção Atual</h2>
                    <p><strong>Técnico:</strong> {data.tecnico}</p>
                    <p><strong>Capitão:</strong> {data.capitao}</p>
                    <p><strong>Jogador Destaque:</strong> {data.jogador_destaque}</p>
                </div>
            </div>
        </div>
    )
}

export default Detalhes;