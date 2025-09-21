const express = require('express');
const { Pool } = require('pg');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Conexão com o banco de dados PostgreSQL
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'Sala',
    password: '2705',
    port: 5432, 
});

app.use(express.json());
    
// Rota para servir a página HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rota para obter os dados de pagamento E os nomes dos alunos
app.get('/api/pagamentos', async (req, res) => {
    try {
        const query = `
            SELECT 
                s.numero_chamada,
                s.nome,
                c.janeiro, c.fevereiro, c.marco, c.abril, c.maio, c.junho, c.julho,
                c.agosto, c.setembro, c.outubro, c.novembro, c.dezembro
            FROM sala AS s
            JOIN caixa_da_sala AS c
            ON s.numero_chamada = c.numero_chamada_caixa
            ORDER BY s.numero_chamada;
        `;
        const result = await pool.query(query);
        
        // Esta linha vai te mostrar os dados no terminal
        console.log(result.rows);
        
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor');
    }
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});