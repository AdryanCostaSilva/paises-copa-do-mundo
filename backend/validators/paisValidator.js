function validarPais(dados) {
    const {nome, sigla, continente, capital, populacao, ranking_fifa, copas_participadas, titulos, ano_ultima_participacao, tecnico, jogador_destaque, grupo_copa_atual, regiao, area_km2, fuso_horario, latitude, longitude, idioma, moeda, codigo_telefone, pib_bilhoes, melhor_resultado, primeira_participacao, vitorias_historico, empates_historico, derrotas_historico,gols_marcados_historico, gols_sofridos_historico, artilheiro_historico, estadio_principal, capacidade_estadio, capitao, confederacao} = dados;

    if (!nome || !sigla || !continente || !capital || !ranking_fifa || !ano_ultima_participacao || !tecnico || !grupo_copa_atual) {
        return "Campos obrigatórios não preenchidos";
    }

    if (typeof sigla !== "string" || sigla.length !== 2)
        return "Sigla deve ter exatamente 2 caracteres";

    dados.sigla = sigla.toUpperCase();

    const numerosNaoNegativos = [
        { campo: "populacao", nome: "População" },
        { campo: "copas_participadas", nome: "Copas participadas" },
        { campo: "titulos", nome: "Títulos" },
        { campo: "vitorias_historico", nome: "Vitórias" },
        { campo: "empates_historico", nome: "Empates" },
        { campo: "derrotas_historico", nome: "Derrotas" },
        { campo: "gols_marcados_historico", nome: "Gols marcados" },
        { campo: "gols_sofridos_historico", nome: "Gols sofridos" },
        { campo: "area_km2", nome: "Área" },
        { campo: "capacidade_estadio", nome: "Capacidade do estádio" },
        { campo: "ranking_fifa", nome: "Ranking Fifa" },
        { campo: "pib_bilhoes", nome: "PIB" }
    ];

    for (let item of numerosNaoNegativos) {
        if (dados[item.campo] == null || dados[item.campo] === "") {
            dados[item.campo] = 0;
        }

        const valor = Number(dados[item.campo]);

        if (isNaN(valor) || valor < 0) {
            return `${item.nome} inválido`;
        }
    }

    const stringsOpcionais = [
        { campo: "jogador_destaque", nome: "Jogador destaque" },
        { campo: "regiao", nome: "Região" },
        { campo: "fuso_horario", nome: "Fuso horário" },
        { campo: "idioma", nome: "Idioma" },
        { campo: "moeda", nome: "Moeda" },
        { campo: "melhor_resultado", nome: "Melhor resultado" },
        { campo: "artilheiro_historico", nome: "Artilheiro histórico" },
        { campo: "estadio_principal", nome: "Estádio principal" },
        { campo: "capitao", nome: "Capitão" },
        { campo: "nome", nome: "Nome" },
        { campo: "continente", nome: "Continente" },
        { campo: "capital", nome: "Capital" },
        { campo: "tecnico", nome: "Técnico" },
        { campo: "confederacao", nome: "Confederação" },

    ];

    for (let item of stringsOpcionais) {
        const valor = dados[item.campo];
        if (valor == null || valor === "") {
            continue
        }

        if (valor != null) {
            if (typeof valor !== "string" || valor.trim() === "" || !isNaN(Number(valor))) {
                return `${item.nome} inválido`;
            }
        }
    }

    const anoAtual = new Date().getFullYear();

    if (ano_ultima_participacao < 1900 || ano_ultima_participacao > anoAtual)
        return "Ano da última participação inválido";

    if (primeira_participacao && (primeira_participacao < 1900 || primeira_participacao > anoAtual))
        return "Ano da primeira participação inválido";

    const gruposValidos = ['A','B','C','D','E','F','G','H','I', 'J', 'K', 'L'];

    if (!gruposValidos.includes(grupo_copa_atual))
        return "Grupo inválido";

    if (latitude && (latitude < -90 || latitude > 90))
        return "Latitude inválida";

    if (longitude && (longitude < -180 || longitude > 180))
        return "Longitude inválida";

    if (dados.latitude === '' || dados.latitude == null){
        dados.latitude = null;
    } 
    if (dados.longitude === '' || dados.longitude == null){
        dados.longitude = null;
    }
    if (dados.primeira_participacao === '' || dados.primeira_participacao == null){
        dados.primeira_participacao = null;
    }

    return null; 
}

module.exports = validarPais;