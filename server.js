import express from "express";
import personagens from "./hobbit/src/data/personagens.js"

const app = express();
app.use(express.json());

const serverPort = 3000;

app.get("/", (req, res) => {
    res.send("Bem Vindo ao servidor do Mundo do Senhor dos Anéis ...");
})

app.get("/personagens", (req, res) => {
    res.json(personagens);
})

app.get("/personagens/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id);

    res.status(200).json(personagem);

    if (personagem) {
        res.status(200).json(bruxo);
    } else {
        res.status(404).json({
            mensagem: "id não encontrado"
        })
    }
})

app.get("/personagens/nome/:nome", (req, res) => {
        let nome = req.params.nome;
        nome = nome.toLowerCase();

        const nomesFiltrados = personagens.filter(p => p.nome.toLowerCase().includes(nome));

        if (nomesFiltrados) {
            res.status(200).json(nomesFiltrados);
        } else {
            res.status(404).json({
                mensagem: "Personagem não encontarado!"
            })
        }
})

app.get("/personagens/raca/:raca", (req, res) => {
        let raca = req.params.raca;
        raca = raca.toLowerCase();

        const racaFiltrados = personagens.filter(p => p.raca.toLowerCase().includes(raca));

        if (racaFiltrados) {
            res.status(200).json(racaFiltrados);
        } else {
            res.status(404).json({
                mensagem: "Raça não encontarado!"
            })
        }
})

app.listen(serverPort, () => {
    console.log("Servidor está rodando...")
});



