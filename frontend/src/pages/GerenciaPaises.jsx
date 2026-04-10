import { useEffect, useState } from 'react';
import '../styles/GerenciaPaisesStyle.css'
import CardGerencia from '../components/CardPaisGerencia.jsx'
import Modal from '../components/Modal.jsx'

function Gerencia(props){

    const [data, setData] = useState([])
    const [visiveis, setVisiveis] = useState(10);

    function getData(){
        fetch("http://localhost:3000/paises")
        .then(data => data.json())
        .then(response => setData(response))
    }

    useEffect(() => {
        console.log("Dados montado!");
        getData();
    }, [])

    useEffect(() => {
        setVisiveis(10);
    }, [props.busca]);

    const filtrados = data.filter(pais =>
        pais.nome.toLowerCase().includes((props.busca || "").toLowerCase())
    );

    const dadosVisiveis = filtrados.slice(0, visiveis);

    const [modalAberto, setModalAberto] = useState(false)
    const [paisEditando, setPaisEditando] = useState(null);
    const [mensagem, setMensagem] = useState("")

    function onSalvar(nome, acao){
        setMensagem(`País: ${nome} ${acao} com sucesso!`);
        fecharModal();
        getData();
        setTimeout(() => setMensagem(""), 3000);
    }

    function abrirCadastro(){
        setPaisEditando(null);
        setModalAberto(true);
    }

    function abrirEdicao(pais){
        setPaisEditando(pais);
        setModalAberto(true);
    }

    function fecharModal() {
        setModalAberto(false);
        setPaisEditando(null);
    }
    
    function deletarPais(id) {
        if (window.confirm("Tem certeza que deseja deletar este país?")) {
            fetch(`http://localhost:3000/paises/${id}`, { method: "DELETE" })
                .then(() => getData());
        }
    }

    useEffect(() => {
        if (modalAberto){
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [modalAberto]);

    useEffect(() => {
        function handleScroll() {
            if (
                window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 &&
                visiveis < filtrados.length
            ) {
                setVisiveis(prev => prev + 10);
            }
        }

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, [visiveis, filtrados.length]);

    let conteudo;
    if (filtrados.length === 0) {
        conteudo = <h1>Nenhum país encontrado!</h1>;
    } else {
        conteudo = dadosVisiveis.map(dados => <CardGerencia key={dados.id} pais={dados} onClickCard={abrirEdicao} onEditar={abrirEdicao} onDeletar={deletarPais} />);
    }   

    return(
        <>
            <h1>Gerencia</h1>

            {mensagem && <p className='mensagem'>{mensagem}</p>}

            {modalAberto && (
                <Modal pais={paisEditando} onFechar={() => { fecharModal(); getData(); }} onSalvar={onSalvar}/>
            )}

            <div className='gerencia'>
                <button className='add' onClick={abrirCadastro}>Adicionar País</button>
                {conteudo}
            </div>
        </>
    )
    
}

export default Gerencia;