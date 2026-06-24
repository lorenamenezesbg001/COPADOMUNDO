import express from "express";
import Jogador from './models/Jogador.js';
import Selecao from './models/Selecao.js';

const app = express();
const PORT = 3001;

// Configura o EJS como motor de views
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
// pasta onde ficam os arquivos .ejs
app.set("views", "./views"); 
//Liberar acesso a pasta public
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use(express.static(__dirname + '/public'))

app.get("/", (req, res) => {
  res.render("index");
});

//Rotas do jogador

app.get("/jogador", async (req, res) => {
  const jogadores = await Jogador.find()
  res.render("jogador/lst", {jogadores});
});

//Excluir

app.get('/jogador/del/:id', async (req, res) => {
   const jogador = await Jogador.findByIdAndDelete(req.params.id)
   res.redirect("/jogador")

});

app.get("/jogador/add",  (req, res) => {

  res.render("jogador/add");
});

app.post("/jogador/add", async (req, res) => {
  const nome = req.body.nome;
  const numero = req.body.numero;
  const selecao = req.body.selecao;
  const gols = req.body.gols;
  const assistencias = req.body.assistencias;
  //grava no banco de dados(Mongo)
  await Jogador.create({nome, numero, selecao, gols, assistencias});
  res.render("jogador/addok");
});

app.get('/jogador/edt/:id', async (req, res) => {

const jogador = await Jogador.findById(req.params.id)

res.render("jogador/edt", {jogador})

});

app.post('/jogador/edt/:id', async (req, res) => {

const jogador = await Jogador.findByIdAndUpdate(req.params.id, req.body)

res.render("jogador/edtok")

});

//Pesquisar

app.post('/jogador', async (req, res) => {
  const { pesquisar } = req.body;
  const regexDinamico = new RegExp(pesquisar, 'i');

  const jogadores = await Jogador.find({
    $or:[{nome:{$regex:pesquisar,$options:'i'}},{$expr: {$regexMatch: {input: { $toString: "$numero" },regex: regexDinamico}}},{selecao:{$regex:pesquisar,$options:'i'}}, {$expr: {$regexMatch: {input: { $toString: "$gols" },regex: regexDinamico}}}, {$expr: {$regexMatch: {input: { $toString: "$assistencias" },regex: regexDinamico}}}]
  });
  res.render("jogador/lst", { jogadores });
});

//Rotas da seleção

app.get("/selecao", async (req, res) => {
  const selecoes = await Selecao.find()
  res.render("selecao/lst", {selecoes});
});

//Excluir

app.get('/selecao/del/:id', async (req, res) => {
   const selecao = await Selecao.findByIdAndDelete(req.params.id)
   res.redirect("/selecao")

});

app.get("/selecao/add",  (req, res) => {

  res.render("selecao/add");
});

app.post("/selecao/add", async (req, res) => {
  const pais = req.body.pais;
  const cores = req.body.cores;
  const continente = req.body.continente;
  const titulos_Mundiais = req.body.titulos_Mundiais;
  //grava no banco de dados(Mongo)
  await Selecao.create({pais, cores, continente, titulos_Mundiais});
  res.render("selecao/addok");
});

app.get('/selecao/edt/:id', async (req, res) => {

const selecao = await Selecao.findById(req.params.id)

res.render("selecao/edt", {selecao})

});

app.post('/selecao/edt/:id', async (req, res) => {

const selecao = await Selecao.findByIdAndUpdate(req.params.id, req.body)

res.render("selecao/edtok")

});

//Pesquisar

app.post('/selecao', async (req, res) => {
  const { pesquisar } = req.body;
  const selecoes = await Selecao.find({
    $or:[{pais:{$regex:pesquisar,$options:'i'}},{cores:{$regex:pesquisar,$options:'i'}},{continente:{$regex:pesquisar,$options:'i'}}]
  });
  res.render("selecao/lst", { selecoes });
});

app.get("/cadastro", (req, res) => {
  res.render("cadastro");
});

app.post("/cadastro", (req, res) => {
  res.render("cadastrook");
});

app.get("/detalhe", (req, res) => {
  res.render("detalhe");
});
app.get("/lista", (req, res) => {
  res.render("lista");
});

app.listen(PORT, ()=>{
 console.log(
    `Servidor rodando em http://localhost:${PORT}`)
});
