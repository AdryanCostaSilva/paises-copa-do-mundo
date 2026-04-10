const db = require('../db');
const validarPais = require('../validators/paisValidator');

exports.listarPaises = (req, res) => {
    db.query('SELECT * FROM pais', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
};

exports.buscarPaisPorId = (req, res) => {
    db.query('SELECT * FROM pais WHERE id = ?', [req.params.id], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results[0]);
    });
};

exports.cadastrarPais = (req, res) => {
    const erro = validarPais(req.body);
    if (erro) return res.status(400).json({ erro });

    const {
        nome, sigla, continente, capital, populacao, ranking_fifa,
        copas_participadas, titulos, ano_ultima_participacao, tecnico,
        jogador_destaque, grupo_copa_atual, regiao, area_km2,
        fuso_horario, latitude, longitude, idioma, moeda,
        codigo_telefone, pib_bilhoes, melhor_resultado,
        primeira_participacao, vitorias_historico,
        empates_historico, derrotas_historico,
        gols_marcados_historico, gols_sofridos_historico,
        artilheiro_historico, estadio_principal,
        capacidade_estadio, capitao, confederacao
    } = req.body;

    db.query(
        `INSERT INTO pais (
            nome, sigla, continente, capital, populacao, ranking_fifa,
            copas_participadas, titulos, ano_ultima_participacao, tecnico,
            jogador_destaque, grupo_copa_atual, regiao, area_km2,
            fuso_horario, latitude, longitude, idioma, moeda,
            codigo_telefone, pib_bilhoes, melhor_resultado,
            primeira_participacao, vitorias_historico,
            empates_historico, derrotas_historico,
            gols_marcados_historico, gols_sofridos_historico,
            artilheiro_historico, estadio_principal,
            capacidade_estadio, capitao, confederacao
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            nome, sigla, continente, capital, populacao, ranking_fifa,
            copas_participadas, titulos, ano_ultima_participacao, tecnico,
            jogador_destaque, grupo_copa_atual, regiao, area_km2,
            fuso_horario, latitude, longitude, idioma, moeda,
            codigo_telefone, pib_bilhoes, melhor_resultado,
            primeira_participacao, vitorias_historico,
            empates_historico, derrotas_historico,
            gols_marcados_historico, gols_sofridos_historico,
            artilheiro_historico, estadio_principal,
            capacidade_estadio, capitao, confederacao
        ],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json({ id: result.insertId, ...req.body });
        }
    );
};

exports.atualizarPais = (req, res) => {
    const erro = validarPais(req.body);
    if (erro) return res.status(400).json({ erro });

    const {
        nome, sigla, continente, capital, populacao, ranking_fifa,
        copas_participadas, titulos, ano_ultima_participacao, tecnico,
        jogador_destaque, grupo_copa_atual, regiao, area_km2,
        fuso_horario, latitude, longitude, idioma, moeda,
        codigo_telefone, pib_bilhoes, melhor_resultado,
        primeira_participacao, vitorias_historico,
        empates_historico, derrotas_historico,
        gols_marcados_historico, gols_sofridos_historico,
        artilheiro_historico, estadio_principal,
        capacidade_estadio, capitao, confederacao
    } = req.body;

    db.query(
        `UPDATE pais SET
            nome=?, sigla=?, continente=?, capital=?, populacao=?, ranking_fifa=?,
            copas_participadas=?, titulos=?, ano_ultima_participacao=?, tecnico=?,
            jogador_destaque=?, grupo_copa_atual=?, regiao=?, area_km2=?,
            fuso_horario=?, latitude=?, longitude=?, idioma=?, moeda=?,
            codigo_telefone=?, pib_bilhoes=?, melhor_resultado=?,
            primeira_participacao=?, vitorias_historico=?,
            empates_historico=?, derrotas_historico=?,
            gols_marcados_historico=?, gols_sofridos_historico=?,
            artilheiro_historico=?, estadio_principal=?,
            capacidade_estadio=?, capitao=?, confederacao=?
        WHERE id=?`,
        [
            nome, sigla, continente, capital, populacao, ranking_fifa,
            copas_participadas, titulos, ano_ultima_participacao, tecnico,
            jogador_destaque, grupo_copa_atual, regiao, area_km2,
            fuso_horario, latitude, longitude, idioma, moeda,
            codigo_telefone, pib_bilhoes, melhor_resultado,
            primeira_participacao, vitorias_historico,
            empates_historico, derrotas_historico,
            gols_marcados_historico, gols_sofridos_historico,
            artilheiro_historico, estadio_principal,
            capacidade_estadio, capitao, confederacao,
            req.params.id
        ],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ id: req.params.id, ...req.body });
        }
    );
};

exports.deletarPais = (req, res) => {
    db.query('DELETE FROM pais WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ mensagem: 'País deletado' });
    });
};