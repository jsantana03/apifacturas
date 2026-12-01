const jsonServer = require("json-server");

const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 3000;
const USER = process.env.API_USER || "admin";
const PASS = process.env.API_PASS || "1234";

server.use(middlewares);

// Basic Authentication
server.use((req, res, next) => {
  const auth = req.headers.authorization || "";
  const [scheme, encoded] = auth.split(" ");

  if (scheme !== "Basic" || !encoded) {
    res.setHeader("WWW-Authenticate", 'Basic realm="Facturas API"');
    return res.status(401).json({ error: "Autenticación requerida" });
  }

  const decoded = Buffer.from(encoded, "base64").toString("utf8");
  const separator = decoded.indexOf(":");
  const user = decoded.slice(0, separator);
  const pass = decoded.slice(separator + 1);

  if (user !== USER || pass !== PASS) {
    res.setHeader("WWW-Authenticate", 'Basic realm="Facturas API"');
    return res.status(401).json({ error: "Credenciales inválidas" });
  }

  next();
});

server.use(router);

server.listen(PORT, "0.0.0.0", () => {
  console.log(`JSON Server corriendo en el puerto ${PORT}`);
});
