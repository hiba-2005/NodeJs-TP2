const WebSocketServer = require("ws").Server;
const CSVToJSON = require("csvtojson");
const path = require("path");

/*
  Ce serveur :
  1) écoute sur le port 5002
  2) quand un client se connecte, lit temp.csv
  3) envoie une ligne JSON toutes les 3 secondes
*/

const wss = new WebSocketServer({ port: 5002 });

console.log("Serveur WebSocket actif : ws://localhost:5002");

wss.on("connection", async function (ws) {
  console.log("Client connecté");

  try {
    // Lire le fichier CSV et le convertir en tableau d'objets JSON
    const data = await CSVToJSON().fromFile(path.join(__dirname, "temp.csv"));

    let i = 0;

    // Envoyer une ligne toutes les 3 secondes
    const timer = setInterval(function () {
      if (i < data.length) {
        ws.send(JSON.stringify(data[i]));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 3000);

    // Arrêter le timer si le client ferme la connexion
    ws.on("close", function () {
      clearInterval(timer);
      console.log("Client déconnecté");
    });

    // Gérer une éventuelle erreur WebSocket
    ws.on("error", function (err) {
      console.log("Erreur WebSocket :", err.message);
    });

  } catch (err) {
    console.log("Erreur serveur :", err.message);
  }
});