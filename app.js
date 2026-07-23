const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const PORT = 8080;

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000", 
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());


io.on('connection', (socket) => {
    console.log('Nuevo cliente conectado:', socket.id);
    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id);
    });
});

app.set('io', io);

const productsRouter = require('./src/routes/products.router');
app.use('/api/products', productsRouter);
const cartsRouter = require('./src/routes/carts.router');
app.use('/api/carts', cartsRouter);

mongoose.connect('mongodb+srv://agostinamasino_db_user:Agostina123123@cluster0.dmzp9j9.mongodb.net/ecommerce?appName=Cluster0')
    .then(() => console.log('¡Conectado a la base de datos MongoDB Atlas!'))
    .catch((error) => console.error('Error conectándose a MongoDB:', error));

app.get('/', (req, res) => {
    res.send('¡Servidor Backend funcionando perfectamente!');
});

server.listen(PORT, () => {
    console.log(`Servidor de e-commerce ejecutándose en el puerto ${PORT}`);
});