import livro from "../models/Livro.js";
import { autor } from "../models/Autor.js"

class LivroController {

    static async listarLivros (req, res) {
        try{
            const listaLivros = await livro.find({});
            res.status(200).json(listaLivros);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - falha na requisição` });
        };
    };

    static async listarLivrosPorId (req, res) {
        try{
            const index = req.params.id;
            const livroEncontrado = await livro.findById(index);
            res.status(200).json(livroEncontrado)
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - falha na requisição do livro` });
        };
    };
    
    static async listarLivrosPorEditora (req, res) {
        const editora = req.query.editora;
        try{
            const livrosPorEditora = await livro.find({ editora: editora });
            res.status(200).json(livrosPorEditora);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - falha na requisição do livro` });
        };
    };

    static async cadastrarLivro (req, res) {
        const novoLivro = req.body;
        try{
            const autorEncontrado = await findById(novoLivro.autor);
            const livroCompleto = { ...novoLivro, autor: { ...autorEncontrado._doc } };
            const livroCriado = await livro.create(livroCompleto)
            res.status(201).json({ message: "criado com sucesso", livro: novoLivro });
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - falha ao cadastrar livro` });
        };
    };

    static async atualizarLivro (req, res) {
        try{
            const index = req.params.id;
            await livro.findByIdAndUpdate(index, req.body);
            res.status(200).json({ message: "Livro atualizado" })
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - falha na atualização do livro` });
        };
    };

    static async excluirLivro (req, res) {
        try{
            const index = req.params.id;
            await livro.findByIdAndDelete(index);
            res.status(204).json({ message: "Livro excluído" })
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - falha na exclusão do livro` });
        };
    };
    
};

export default LivroController;