const livros = require("../data/livros");

const findAll = () => {
  return livros;
};

const findById = (id) => {
  return livros.find((livro) => livro.id === id);
};

const create = (livro) => {
  livros.push(livro);
  return livro;
};

const update = (id, dados) => {
  const livro = findById(id);
  if (!livro) return null;

  if (dados.titulo) livro.titulo = dados.titulo;
  if (dados.autor) livro.autor = dados.autor;

  return livro;
};

const remove = (id) => {
  const index = livros.findIndex((livro) => livro.id === id);
  if (index === -1) return null;

  const livroRemovido = livros[index];
  livros.splice(index, 1);
  return livroRemovido;
};


module.exports = { findAll, findById, create, update, remove };