const http = require('http');
// Grab the port from the command line argument (e.g., node server.js 8081)
const port = process.argv[2] || 8081;

http.createServer((req, res) => {
    console.log(`[Worker ${port}] Received a request.`);
    
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Response from Backend Server on port ${port}\n`);
}).listen(port, () => {
    console.log(`Worker process started on port ${port}`);
});