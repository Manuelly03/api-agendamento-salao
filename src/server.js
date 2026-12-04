import express from 'express';
import clienteRoutes from './routes/clienteRoutes.js'
import profissionalRoutes from './routes/profissionalRoutes.js'
import servicosRoutes from './routes/servicosRoutes.js';
import agendamentoRoutes from './routes/agendamentoRoutes.js'
import { conectar } from './config/database.js';

const app = express();

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
    res.header(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, PATCH, DELETE, OPTIONS'
    );
    res.header('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());
app.use(clienteRoutes);
app.use(profissionalRoutes);
app.use(servicosRoutes);
app.use(agendamentoRoutes);

app.get('/', (req, res) => {
        res.json({
mensagem: 'API de Agendamento para Salão de Beleza'
    });
});

const PORT = 3000;

async function iniciarServidor() {
    await conectar();

    app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
}

iniciarServidor().catch(console.error);
