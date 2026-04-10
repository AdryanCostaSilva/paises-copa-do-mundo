import { useEffect, useState } from 'react';
import '../styles/ListagemPaisesStyle.css'
import Card from '../components/CardPais.jsx'

function Listagem(props){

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
        conteudo = dadosVisiveis.map(dados => <Card key={dados.id} pais={dados} />);
    }   

    return(
        <>
            <h1>Paises da Copa 2026</h1>
            <div className='listagem'>
                {conteudo}
            </div>
        </>
    )
    
}

export default Listagem;