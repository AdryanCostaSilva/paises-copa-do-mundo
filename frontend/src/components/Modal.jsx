import {useState} from 'react';
import '../styles/ModalStyle.css'

function Modal({ pais, onFechar, onSalvar }) {
    const [form, setForm] = useState({
        nome: pais?.nome || "",
        sigla: pais?.sigla || "",
        continente: pais?.continente || "",
        regiao: pais?.regiao || "",
        capital: pais?.capital || "",
        area_km2: pais?.area_km2 || "",
        fuso_horario: pais?.fuso_horario || "",
        latitude: pais?.latitude || "",
        longitude: pais?.longitude || "",
        populacao: pais?.populacao || "",
        idioma: pais?.idioma || "",
        moeda: pais?.moeda || "",
        codigo_telefone: pais?.codigo_telefone || "",
        pib_bilhoes: pais?.pib_bilhoes || "",
        confederacao: pais?.confederacao || "",
        ranking_fifa: pais?.ranking_fifa || "",
        copas_participadas: pais?.copas_participadas || 0,
        titulos: pais?.titulos || 0,
        melhor_resultado: pais?.melhor_resultado || "",
        primeira_participacao: pais?.primeira_participacao || "",
        ano_ultima_participacao: pais?.ano_ultima_participacao || "",
        vitorias_historico: pais?.vitorias_historico || 0,
        empates_historico: pais?.empates_historico || 0,
        derrotas_historico: pais?.derrotas_historico || 0,
        gols_marcados_historico: pais?.gols_marcados_historico || 0,
        gols_sofridos_historico: pais?.gols_sofridos_historico || 0,
        artilheiro_historico: pais?.artilheiro_historico || "",
        grupo_copa_atual: pais?.grupo_copa_atual || "",
        estadio_principal: pais?.estadio_principal || "",
        capacidade_estadio: pais?.capacidade_estadio || "",
        tecnico: pais?.tecnico || "",
        capitao: pais?.capitao || "",
        jogador_destaque: pais?.jogador_destaque || "",
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit() {
        if (!form.nome) return alert("Nome é obrigatório!");
        if (!form.sigla) return alert("Sigla é obrigatória!");
        if (!form.continente) return alert("Continente é obrigatório!");
        if (!form.capital) return alert("Capital é obrigatória!");
        if (!form.ranking_fifa) return alert("Ranking FIFA é obrigatório!");
        if (!form.copas_participadas && form.copas_participadas !== 0) return alert("Copas participadas é obrigatório!");
        if (!form.titulos && form.titulos !== 0) return alert("Títulos é obrigatório!");
        if (!form.ano_ultima_participacao) return alert("Ano da última participação é obrigatório!");
        if (!form.tecnico) return alert("Técnico é obrigatório!");
        if (!form.grupo_copa_atual) return alert("Grupo é obrigatório!");

        const url = pais 
            ? `http://localhost:3000/paises/${pais.id}` 
            : "http://localhost:3000/paises";

        const method = pais ? "PUT" : "POST";

        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        })
        .then(async (response) => {
            let data;

            try {
                data = await response.json();
            } catch {
                throw new Error("Erro inesperado no servidor");
            }

            if (!response.ok) {
                throw new Error(data.erro || "Erro ao salvar");
            }

            onSalvar(form.nome, pais ? "atualizado" : "adicionado");
        })
        .catch(err => {
            alert(err.message);
        });
    }

    return (
        <div className='modalOverlay'>
            <div className="modal">
                <h2>{pais ? "Editar País" : "Cadastrar País"}</h2>

                <h3>Identificação</h3>
                
                <label>Nome *</label>
                <input name="nome" value={form.nome} onChange={handleChange} placeholder="" />
                <label>Sigla (ex: BR) *</label>
                <input name="sigla" value={form.sigla} onChange={handleChange} placeholder="" />
                <label>Continente *</label>
                <input name="continente" value={form.continente} onChange={handleChange} placeholder="" />
                <label>Região (ex: South America)</label>
                <input name="regiao" value={form.regiao} onChange={handleChange} placeholder="" />
                <label>Capital *</label>
                <input name="capital" value={form.capital} onChange={handleChange} placeholder="" />

                <h3>Geografia</h3>
                <label>Área (km²)</label>
                <input name="area_km2" value={form.area_km2} onChange={handleChange} placeholder="" type="number" />
                <label>Fuso horário (ex: UTC-03:00)</label>
                <input name="fuso_horario" value={form.fuso_horario} onChange={handleChange} placeholder="" />
                <label>Latitude</label>
                <input name="latitude" value={form.latitude} onChange={handleChange} placeholder="" type="number" />
                <label>Longitude</label>
                <input name="longitude" value={form.longitude} onChange={handleChange} placeholder="" type="number" />

                <h3>Dados Demográficos</h3>
                <label>População</label>
                <input name="populacao" value={form.populacao} onChange={handleChange} placeholder="" type="number" />
                <label>Idioma</label>
                <input name="idioma" value={form.idioma} onChange={handleChange} placeholder="" />
                <label>Moeda</label>
                <input name="moeda" value={form.moeda} onChange={handleChange} placeholder="" />
                <label>Código telefone (ex: +55)</label>
                <input name="codigo_telefone" value={form.codigo_telefone} onChange={handleChange} placeholder="" />
                <label>PIB (bilhões)</label>
                <input name="pib_bilhoes" value={form.pib_bilhoes} onChange={handleChange} placeholder="" type="number" />

                <h3>Histórico na Copa</h3>
                <label>Confederação (ex: CONMEBOL)</label>
                <input name="confederacao" value={form.confederacao} onChange={handleChange} placeholder="" />
                <label>Ranking FIFA *</label>
                <input name="ranking_fifa" value={form.ranking_fifa} onChange={handleChange} placeholder="" type="number" />
                <label>Copas participadas *</label>
                <input name="copas_participadas" value={form.copas_participadas} onChange={handleChange} placeholder="" type="number" />
                <label>Títulos *</label>
                <input name="titulos" value={form.titulos} onChange={handleChange} placeholder="" type="number" />
                <label>Melhor resultado (ex: Campeão)</label>
                <input name="melhor_resultado" value={form.melhor_resultado} onChange={handleChange} placeholder="" />
                <label>Primeira participação</label>
                <input name="primeira_participacao" value={form.primeira_participacao} onChange={handleChange} placeholder="" type="number" />
                <label>Ano última participação *</label>
                <input name="ano_ultima_participacao" value={form.ano_ultima_participacao} onChange={handleChange} placeholder="" type="number" />
                <label>Vitórias histórico</label>
                <input name="vitorias_historico" value={form.vitorias_historico} onChange={handleChange} placeholder="" type="number" />
                <label>Empates histórico</label>
                <input name="empates_historico" value={form.empates_historico} onChange={handleChange} placeholder="" type="number" />
                <label>Derrotas histórico</label>
                <input name="derrotas_historico" value={form.derrotas_historico} onChange={handleChange} placeholder="" type="number" />
                <label>Gols marcados histórico</label>
                <input name="gols_marcados_historico" value={form.gols_marcados_historico} onChange={handleChange} placeholder="" type="number" />
                <label>Gols sofridos histórico</label>
                <input name="gols_sofridos_historico" value={form.gols_sofridos_historico} onChange={handleChange} placeholder="" type="number" />
                <label>Artilheiro histórico</label>
                <input name="artilheiro_historico" value={form.artilheiro_historico} onChange={handleChange} placeholder="" />

                <h3>Copa Atual</h3>
                <label>Grupo (ex: A) *</label>
                <input name="grupo_copa_atual" value={form.grupo_copa_atual} onChange={handleChange} placeholder="" />
                <label>Estádio principal</label>
                <input name="estadio_principal" value={form.estadio_principal} onChange={handleChange} placeholder="" />
                <label>Capacidade do estádio</label>
                <input name="capacidade_estadio" value={form.capacidade_estadio} onChange={handleChange} placeholder="" type="number" />

                <h3>Seleção Atual</h3>
                <label>Técnico *</label>
                <input name="tecnico" value={form.tecnico} onChange={handleChange} placeholder="" />
                <label>Capitão</label>
                <input name="capitao" value={form.capitao} onChange={handleChange} placeholder="" />
                <label>Jogador destaque</label>
                <input name="jogador_destaque" value={form.jogador_destaque} onChange={handleChange} placeholder="" />

                <div className='modalButtons'>
                    <button onClick={handleSubmit} className='salvar'>Salvar</button>
                    <button onClick={onFechar} className='cancelar'>Cancelar</button>
                </div>
            </div>
        </div>
    );
}

export default Modal;