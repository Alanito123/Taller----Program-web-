import * as http from 'http'; 
import app from './app/server.js'; 

const server = http.createServer(app); 

server.listen(app.get('port'), '0.0.0.0', () => {
    console.log(`server running on port ${app.get('port')}`); 
})