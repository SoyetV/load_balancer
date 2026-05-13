const http = require('http');
const https = require('https'); // Needed to talk to Vercel

const servers = [
    { host: 'localhost', port: 8081, type: 'http' }, // Local Worker
    { host: 'soyet-game.vercel.app', port: 443, type: 'https' } // Cloud Worker
];

let current = 0;

const lb = http.createServer((req, res) => {    
    const target = servers[current];
    current = (current + 1) % servers.length;

    console.log(`Routing to: ${target.host}`);

    const protocol = target.type === 'https' ? https : http;
    
    const options = {
        hostname: target.host,
        port: target.port,
        path: req.url,
        method: req.method,
        headers: { ...req.headers, host: target.host } // Crucial: Vercel needs the host header
    };

    const proxyReq = protocol.request(options, (proxyRes) => {
        res.writeHead(proxyRes.statusCode, proxyRes.headers);
        proxyRes.pipe(res);
    });

    proxyReq.on('error', (e) => {
        res.writeHead(502);
        res.end("Worker unavailable");
    });

    req.pipe(proxyReq);
});

lb.listen(3000, '0.0.0.0');