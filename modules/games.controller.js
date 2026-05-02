import gameservice from './games.service.js';

const gamesController = {}; 

gamesController.getGames = (req, res) => {
    const games = gameservice.getGames(); 
    res.status(200).json(games);
}

gamesController.getGame = (req, res) => {
    const Id = req.params.id; 
    const game = gameservice.getGame(Id); 
    res.status(200).send({
        game: game
    })
}

gamesController.addGame = (req, res) => {
    const {name, NumPlayers, tiempo, date, state} = req.body;
    const newGame = gameservice.addGame(name, NumPlayers, tiempo, date, state);
    res.status(201).send({ 
        game: newGame
    })
}

gamesController.deleteGame = (req, res) => {
    const ID = req.params.id; 
    gameservice.deleteGame(ID); 
    res.status(204).send();
}

gamesController.updateGame = (req, res) => {
    const ID = req.params.id; 
    const {name, NumPlayers, tiempo, date, state} = req.body;
    const updatedGame = gameservice.updateGame(ID, name, NumPlayers, tiempo, date, state);
    res.status(200).send({
        game: updatedGame
    })
}

export default gamesController; 