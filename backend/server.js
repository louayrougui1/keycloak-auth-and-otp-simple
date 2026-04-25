import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import jwksClient from "jwks-rsa";
import requireRole from "./middleware/requiredRole.js";
const app = express();
app.use(cors());

const client = jwksClient({
  jwksUri: "http://localhost:8080/realms/myrealm/protocol/openid-connect/certs",
});

function getKey(header, callback) {
  client.getSigningKey(header.kid, function (err, key) {
    const signingKey = key.getPublicKey();
    callback(null, signingKey);
  });
}

function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, getKey, {}, (err, decoded) => {
    if (err) return res.sendStatus(403);
    req.user = decoded;
    next();
  });
}

app.get("/api/protected", authenticate, (req, res) => {
  res.json({
    message: "Backend secured with Keycloak",
    user: req.user,
  });
});

app.get("/api/admin", authenticate, requireRole("admin"), (req, res) => {
  res.json({
    message: "Welcome admin 👑",
    user: req.user,
  });
});

app.get("/api/user", authenticate, requireRole("user"), (req, res) => {
  res.json({
    message: "Welcome user 👤",
  });
});

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});
