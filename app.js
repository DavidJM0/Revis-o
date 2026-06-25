const express = require('express');
const exphbs = require('express-handlebars');
const sequelize = require('./config/db');
const Estudante = require('./models/estudade.model')
const app = express();

// Configura o Handlebars como view engine
app.engine('handlebars', exphbs.engine({defaultLayout:false}));
app.set('view engine', 'handlebars');

app.get('/', (req, res) => {
    res.send('Testando a aplicação');
});

app.get('/listarEstudantes/', (req, res) => {
    res.render("listarEstudantes")
});




async function conectarBD() {
  try {
    
    await sequelize.sync();
    console.log('Conexão com o banco de dados estabelecida com sucesso!');
  } catch (erro) {
    console.error('Erro ao conectar:', erro);
  }
}

conectarBD();


app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});