const express = require('express');
const { createServer } = require('node:http');
const { join } = require('node:path')
const { Server } = require('socket.io');


const app = express();
const server = createServer(app);
const io = new Server(server)

app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'index.html'))

})

io.on('connection', (socket) => {
   socket.on('join_room', (roomName, username) => {
    socket.join(roomName)
    io.to(roomName).emit("a new connection made with " + username)
    console.log(`${username} joined room ${roomName}`)

   })
   socket.on('chat message', (msg, username) => {
    // console.log('message: ' + msg)
    io.emit('chat message', username + ": " + msg)
   })
})

server.listen(3000, () => {
    console.log('server running at http://localhost:3000')
})