import app from "./src/app.js";

const PORT = 3000;

const rotas = {
    "/": "Curso de Node.Js",
    "/livros": "Entrei na rota livros",
    "/autores": "Entrei na rota autores"
}

app.listen(PORT, () => {
    console.log("Sevidor escutando!");
});