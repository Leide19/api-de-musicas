//clienteRoutes.js
const express = require('express');
const router = express.Router();
const musicaController =
require('../Controllers/musicaController');
//Lembrando que a rota raiz tem a palavra clientes, definido no app.js
// Rota para obter todos os clientes
router.get('/', musicaController.getAllMusicas);
// Rota para obter um único cliente pelo ID
router.get('/:id', musicaController.getMusicaById);
// Rota para criar um novo cliente
router.post('/', musicaController.createMusica);
// Rota para atualizar um cliente existente
router.put('/:id', musicaController.updateMusica);
// Rota para deletar um cliente
router.delete('/:id', musicaController.deleteMusica);
module.exports = router;