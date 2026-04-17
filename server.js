const http = require("http")
const fs = require("fs")
const name = "Everson"

server = http.createServer((req, res) => {
    console.log(req.url)
    file = fs.readFileSync("./index.html", "utf-8")
    file = file.replace("{{Mudar}}", req.url)
    res.writeHead(200, {"Content-Type": "text/html"})
    res.end(file)
    
})

server.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})