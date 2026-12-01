const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const USER = process.env.API_USER || "admin";
const PASS = process.env.API_PASS || "1234";

const db = JSON.parse(fs.readFileSync(path.join(__dirname, "db.json"), "utf8"));

const server = http.createServer((req, res) => {
  // Validar Basic Auth
  const auth = req.headers.authorization || "";
  const [scheme, encoded] = auth.split(" ");

  if (scheme !== "Basic" || !encoded) {
    res.writeHead(401, {
      "WWW-Authenticate": 'Basic realm="Facturas API"',
      "Content-Type": "application/json",
    });
    return res.end(JSON.stringify({ error: "Autenticación requerida" }));
  }

  const decoded = Buffer.from(encoded, "base64").toString("utf8");
  const separator = decoded.indexOf(":");
  const user = decoded.slice(0, separator);
  const pass = decoded.slice(separator + 1);

  if (user !== USER || pass !== PASS) {
    res.writeHead(401, {
      "WWW-Authenticate": 'Basic realm="Facturas API"',
      "Content-Type": "application/json",
    });
    return res.end(JSON.stringify({ error: "Credenciales inválidas" }));
  }

  // Rutas
  if (req.method === "GET" && req.url === "/facturas") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(db.facturas));
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Ruta no encontrada" }));
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
