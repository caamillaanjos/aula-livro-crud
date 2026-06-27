const livroModel = require("../models/livroModel");

const listarLivros = (req, res) => {
  const livros = livroModel.findAll();
  res.status(200).json(livros);
};

const buscarLivroPorId = (req, res) => {
  const id = Number(req.params.id);
  const livro = livroModel.findById(id);

  if (!livro) {
    return res.status(404).json({ mensagem: "Livro não encontrado" });
  }

  res.status(200).json(livro);
};

const criarLivro = (req, res) => {
  const { titulo, autor } = req.body;

  if (!titulo || !autor) {
    return res.status(400).json({ mensagem: "Título e autor são obrigatórios" });
  }

  const novoLivro = {
    id: Date.now(),
    titulo,
    autor,
  };

  const livroCriado = livroModel.create(novoLivro);
  res.status(201).json(livroCriado);
};

const atualizarLivro = (req, res) => {
  const id = Number(req.params.id);
  const { titulo, autor } = req.body;

  if (!titulo && !autor) {
    return res.status(400).json({ mensagem: "Informe ao menos título ou autor para atualizar" });
  }

  const livroAtualizado = livroModel.update(id, { titulo, autor });

  if (!livroAtualizado) {
    return res.status(404).json({ mensagem: "Livro não encontrado" });
  }

  res.status(200).json(livroAtualizado);
};

const deletarLivro = (req, res) => {
  const id = Number(req.params.id);
  const livroRemovido = livroModel.remove(id);

  if (!livroRemovido) {
    return res.status(404).json({ mensagem: "Livro não encontrado" });
  }

  res.status(200).json({ mensagem: "Livro removido com sucesso", livro: livroRemovido });
};

module.exports = { listarLivros, buscarLivroPorId, criarLivro, atualizarLivro, deletarLivro };