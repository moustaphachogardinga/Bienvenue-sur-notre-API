const http = require('http'); // Utilisation du module HTTP natif

const server = http.createServer();

server.on('request', (req, res) => {
    // Définir le type de contenu pour le navigateur
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.write('BIENVENUE SUR NOTRE API');
    res.end();
});

const PORT = 3000; // Nouveau port
server.listen(PORT, () => {
    console.log(`Server en écoute sur http://localhost:${PORT}`);
});
