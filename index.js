const express = require('express');
const app = express();
const PORT = 3000;

// Permite que o Express entenda requisições com corpo em formato JSON
app.use(express.json());

// Importando a nossa "base de dados" local
let alunos = require('./alunos.json');

// 1. Exibir todos os alunos [GET /alunos]
app.get('/alunos', (req, res) => {
    res.status(200).json(alunos);
});

// 2. Buscar um aluno pelo RA [GET /alunos/:ra]
app.get('/alunos/:ra', (req, res) => {
    const { ra } = req.params;
    const aluno = alunos.find(a => a.ra === ra);

    if (!aluno) {
        return res.status(404).json({ mensagem: "Aluno não encontrado." });
    }

    res.status(200).json(aluno);
});

// 3. Listar todas as disciplinas de um aluno [GET /alunos/:ra/disciplinas]
app.get('/alunos/:ra/disciplinas', (req, res) => {
    const { ra } = req.params;
    const aluno = alunos.find(a => a.ra === ra);

    if (!aluno) {
        return res.status(404).json({ mensagem: "Aluno não encontrado." });
    }

    res.status(200).json(aluno.disciplinas);
});

// 4. Atualizar os dados de um aluno [PUT /alunos/:ra]
app.put('/alunos/:ra', (req, res) => {
    const { ra } = req.params;
    const { nome, disciplinas } = req.body; // Dados que o usuário quer atualizar

    const alunoIndex = alunos.findIndex(a => a.ra === ra);

    if (alunoIndex === -1) {
        return res.status(404).json({ mensagem: "Aluno não encontrado." });
    }

    // Atualiza os dados mantendo o RA original
    alunos[alunoIndex] = {
        ...alunos[alunoIndex],
        nome: nome || alunos[alunoIndex].nome,
        disciplinas: disciplinas || alunos[alunoIndex].disciplinas
    };

    res.status(200).json({ mensagem: "Aluno atualizado com sucesso!", aluno: alunos[alunoIndex] });
});

// Iniciando o servidor na porta configurada
app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso em http://localhost:${PORT}`);
});