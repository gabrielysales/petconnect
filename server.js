const express = require('express');
const exphbs = require('express-handlebars');
const bodyParser = require('body-parser');
const sequelize = require('./config/database');

// Models - CORRIGIDO: O CAMINHO DEVE USAR A MESMA CAPITALIZAÇÃO DO ARQUIVO (ex: 'Agendamento')
const Agendamento = require('./models/agendamento'); // Corrigido
const Prestador = require('./models/prestador');     // Corrigido (Caminho relativo)
const Tutor = require('./models/tutor');             // Corrigido
const Veterinario = require('./models/veterinario'); // Corrigido
const Servico = require('./models/servico');         // Corrigido
const Animal = require('./models/animal');           // Corrigido

const app = express();


// Configurações
app.engine('handlebars', exphbs.engine({ defaultLayout: 'main' }));
app.set('view engine', 'handlebars');
app.set('views', './views'); // Garante que o Express encontre a pasta views

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));

// Sincronizar banco
sequelize.sync();

// rota Home
app.get('/', (req, res) => res.render('home'));

// ===================================================================
// ROTAS CRUD - AGENDAMENTO
// ===================================================================
app.get('/agendamento', async (req, res) => {
    const agendamentos = await Agendamento.findAll();
    res.render('agendamento/list', { agendamentos });
});
app.get('/agendamento/novo', (req, res) => {
    res.render('agendamento/form');
});
app.post('/agendamento/novo', async (req, res) => {
    await Agendamento.create(req.body);
    res.redirect('/agendamento');
});
app.get('/agendamento/editar/:id', async (req, res) => {
    const agendamento = await Agendamento.findByPk(req.params.id);
    res.render('agendamento/edit', { agendamento });
});
app.post('/agendamento/editar/:id', async (req, res) => {
    await Agendamento.update(req.body, { where: { id: req.params.id } });
    res.redirect('/agendamento');
});
app.get('/agendamento/deletar/:id', async (req, res) => {
    await Agendamento.destroy({ where: { id: req.params.id } });
    res.redirect('/agendamento');
});

// ===================================================================
// ROTAS CRUD - PRESTADORES
// ===================================================================
app.get('/prestadores', async (req, res) => {
    const prestadores = await Prestador.findAll();
    res.render('prestadores/list', { prestadores });
});
app.get('/prestadores/novo', (req, res) => {
    res.render('prestadores/form');
});
app.post('/prestadores/novo', async (req, res) => {
    await Prestador.create(req.body);
    res.redirect('/prestadores');
});
app.get('/prestadores/editar/:id', async (req, res) => {
    const prestador = await Prestador.findByPk(req.params.id);
    res.render('prestadores/edit', { prestador });
});
app.post('/prestadores/editar/:id', async (req, res) => {
    await Prestador.update(req.body, { where: { id: req.params.id } });
    res.redirect('/prestadores');
});
app.get('/prestadores/deletar/:id', async (req, res) => {
    await Prestador.destroy({ where: { id: req.params.id } });
    res.redirect('/prestadores');
});

// ===================================================================
// ROTAS CRUD - TUTORES
// ===================================================================
app.get('/tutores', async (req, res) => {
    const tutores = await Tutor.findAll();
    res.render('tutores/list', { tutores });
});
app.get('/tutores/novo', (req, res) => {
    res.render('tutores/form');
});
app.post('/tutores/novo', async (req, res) => {
    await Tutor.create(req.body);
    res.redirect('/tutores');
});
app.get('/tutores/editar/:id', async (req, res) => {
    const tutor = await Tutor.findByPk(req.params.id);
    res.render('tutores/edit', { tutor });
});
app.post('/tutores/editar/:id', async (req, res) => {
    await Tutor.update(req.body, { where: { id: req.params.id } });
    res.redirect('/tutores');
});
app.get('/tutores/deletar/:id', async (req, res) => {
    await Tutor.destroy({ where: { id: req.params.id } });
    res.redirect('/tutores');
});

// ===================================================================
// ROTAS CRUD - VETERINARIOS
// ===================================================================
app.get('/veterinarios', async (req, res) => {
    const veterinarios = await Veterinario.findAll();
    res.render('veterinarios/list', { veterinarios });
});
app.get('/veterinarios/novo', (req, res) => {
    res.render('veterinarios/form');
});
app.post('/veterinarios/novo', async (req, res) => {
    await Veterinario.create(req.body);
    res.redirect('/veterinarios');
});
app.get('/veterinarios/editar/:id', async (req, res) => {
    const veterinario = await Veterinario.findByPk(req.params.id);
    res.render('veterinarios/edit', { veterinario });
});
app.post('/veterinarios/editar/:id', async (req, res) => {
    await Veterinario.update(req.body, { where: { id: req.params.id } });
    res.redirect('/veterinarios');
});
app.get('/veterinarios/deletar/:id', async (req, res) => {
    await Veterinario.destroy({ where: { id: req.params.id } });
    res.redirect('/veterinarios');
});

// ===================================================================
// ROTAS CRUD - SERVICOS
// ===================================================================
app.get('/servicos', async (req, res) => {
    const servicos = await Servico.findAll();
    res.render('servicos/list', { servicos });
});
app.get('/servicos/novo', (req, res) => {
    res.render('servicos/form');
});
app.post('/servicos/novo', async (req, res) => {
    await Servico.create(req.body);
    res.redirect('/servicos');
});
app.get('/servicos/editar/:id', async (req, res) => {
    const servico = await Servico.findByPk(req.params.id);
    res.render('servicos/edit', { servico });
});
app.post('/servicos/editar/:id', async (req, res) => {
    await Servico.update(req.body, { where: { id: req.params.id } });
    res.redirect('/servicos');
});
app.get('/servicos/deletar/:id', async (req, res) => {
    await Servico.destroy({ where: { id: req.params.id } });
    res.redirect('/servicos');
});

// ===================================================================
// ROTAS CRUD - ANIMAIS
// ===================================================================
app.get('/animais', async (req, res) => {
    const animais = await Animal.findAll();
    res.render('animais/list', { animais });
});
app.get('/animais/novo', (req, res) => {
    res.render('animais/form');
});
app.post('/animais/novo', async (req, res) => {
    await Animal.create(req.body);
    res.redirect('/animais');
});
app.get('/animais/editar/:id', async (req, res) => {
    const animal = await Animal.findByPk(req.params.id);
    res.render('animais/edit', { animal });
});
app.post('/animais/editar/:id', async (req, res) => {
    await Animal.update(req.body, { where: { id: req.params.id } });
    res.redirect('/animais');
});
app.get('/animais/deletar/:id', async (req, res) => {
    await Animal.destroy({ where: { id: req.params.id } });
    res.redirect('/animais');
});


// ===================================================================
// INÍCIO DO SERVIDOR (Esta é a parte que gera o log!)
// ===================================================================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`✅ Servidor rodando na porta ${PORT}. Acesse: http://localhost:${PORT}`);
});