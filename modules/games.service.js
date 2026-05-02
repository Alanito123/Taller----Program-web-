const gameservice = {};

let games = []; 
let ID = 1; 

//Devuelve el catalogo completo de juegos agregados 
gameservice.getGames = () => {
    return games; 
}

//Devuelve un juego en especifico segun su id
gameservice.getGame = (id) => {
    for (let game of games){
        if (game.id == id){
            return game;
        }
    }
    return null; 
}

//Agrega un juego nuevo al catalogo 
gameservice.addGame = (name, NumPlayers, tiempo, date, state) => {
    const newGame = {
        id: ID,
        name: name, 
        NumPlayers: NumPlayers,
        tiempo: tiempo,
        date: date,
        state: state
    }
    games.push(newGame);
    ID++;
    return newGame; 
}

//Elimina un juego del catalogo segun su id
gameservice.deleteGame = (id) => {
    for (let game of games){
        if(game.id == id){
            ID--;
            games.splice(games.indexOf(game), 1);  
            break; 
        }
    }
    return null; 
}

gameservice.updateGame = (id, name, NumPlayers, tiempo, date, state) => {
    for (let game of games){
        if(game.id == id){
            game.name = name; 
            game.NumPlayers = NumPlayers; 
            game.tiempo = tiempo; 
            game.date = date; 
            game.state = state; 
            return game; 
        }
    }
    return null; 
}

export default gameservice; 
