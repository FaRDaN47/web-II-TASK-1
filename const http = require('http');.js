const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

const PORT = 3000;

const server = http.createServer((req, res) => {

    // Serve CSS
    if (req.url.startsWith('/css')) {
        const cssPath = path.join(__dirname, req.url);

        fs.readFile(cssPath, (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end('CSS File Not Found');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/css' });
                res.end(data);
            }
        });

        return;
    }

    // GET REQUESTS
    if (req.method === 'GET') {

        let filePath = '';

        switch (req.url) {
            case '/':
                filePath = './SCHOL NEWS.html';
                break;

            case '/trending':
                filePath = './TRENDIN NEWS.html';
                break;

            case '/business':
                filePath = './BIZ NEWS.html';
                break;

            case '/tech':
                filePath = './TECH NEWS.html';
                break;

            case '/login':
                filePath = './LOGIN PAGE.html';
                break;

            case '/register':
                filePath = './SIGN UP PAGE.html';
                break;

            default:
                res.writeHead(404);
                res.end('Page Not Found');
                return;
        }

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Server Error');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }

    // POST REQUESTS
    else if (req.method === 'POST') {

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const formData = querystring.parse(body);

            const username = formData.username;
            const password = formData.password;

            // USER REGISTRATION
            if (req.url === '/register') {

                const userData = `${username},${password}\n`;

                fs.appendFile('users.txt', userData, err => {
                    if (err) {
                        res.writeHead(500);
                        res.end('Error saving user');
                    } else {
                        res.writeHead(200);
                        res.end('Registration Successful');
                    }
                });
            }

            // USER LOGIN
            else if (req.url === '/login') {

                fs.readFile('users.txt', 'utf8', (err, data) => {

                    if (err) {
                        res.writeHead(500);
                        res.end('Error reading file');
                        return;
                    }

                    const users = data.split('\n');

                    let found = false;

                    users.forEach(user => {
                        const [storedUser, storedPass] = user.split(',');

                        if (
                            username === storedUser &&
                            password === storedPass
                        ) {
                            found = true;
                        }
                    });

                    if (found) {
                        res.writeHead(200);
                        res.end('Login Successful');
                    } else {
                        res.writeHead(401);
                        res.end('Invalid Credentials');
                    }
                });
            }
        });
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});