const express = require('express');
const server = express();
const PORT = 3000;
const path = require('path');

const homeRoutes = require('./route/homeRoute');
const taskRoutes = require('./route/taskRoute');

server.set('view engine', 'ejs');
server.set('views', 'view');

server.use(express.static(path.join(__dirname, 'public')));

server.use(express.urlencoded({ extended: true }));
server.use(express.json()); 
    
server.use(homeRoutes);
server.use(taskRoutes);

// 404 not found
server.use((req, res) => {
    res.status(404).render("notFound", {
        title: "Page Not Found"
    });
});


server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});