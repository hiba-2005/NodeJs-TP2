# 🌦️ TP 2 : Dashboard météo en temps réel avec WebSocket

## 📌 Description

Ce projet consiste à développer une application web temps réel permettant d’afficher des données météo (température et pluie) à partir d’un fichier CSV.

Le système repose sur une communication **WebSocket** entre :

* un **serveur Node.js**
* un **client web (HTML + Chart.js)**

Les données sont envoyées progressivement (toutes les 3 secondes) et affichées dynamiquement sous forme de :

* tableau HTML
* graphiques interactifs

---

## 🎯 Objectifs pédagogiques

* Comprendre le fonctionnement des **WebSockets**
* Lire un fichier CSV et le convertir en JSON
* Manipuler des données côté client avec JavaScript
* Utiliser **Chart.js** pour la visualisation
* Mettre en place une mise à jour temps réel

---

## 🛠️ Technologies utilisées

* Node.js
* WebSocket (`ws`)
* CSV to JSON (`csvtojson`)
* HTML / CSS / JavaScript
* Chart.js

---

## 📁 Structure du projet

```
meteo-realtime/
│
├── app2.js           # Serveur WebSocket
├── index_tab.html    # Interface web (client)
├── temp.csv          # Données météo
├── package.json
└── node_modules/
```

---

## 📊 Données utilisées

Le fichier `temp.csv` contient les informations suivantes :

```csv
mois,tmax,tmin,pluie
Jan,18,8,6
Fev,20,9,5
Mar,23,11,4
...
```

Chaque ligne représente :

* le mois
* la température maximale
* la température minimale
* le nombre de jours de pluie

---

## ⚙️ Installation

1. Cloner ou créer le projet
2. Installer les dépendances :

```bash
npm install ws csvtojson
```

---

## ▶️ Exécution

Lancer le serveur :

```bash
node app2.js
```

ou avec nodemon :

```bash
nodemon app2.js
```

---

## 🌐 Utilisation

1. Ouvrir le fichier :

```bash
index_tab.html
```

2. Le client se connecte automatiquement au serveur WebSocket :

```bash
ws://localhost:5002
```

---

## ✅ Résultat attendu

* Une nouvelle ligne s’ajoute **toutes les 3 secondes**
* Les graphiques se mettent à jour automatiquement
* Le statut affiche : **WebSocket connecté**
* Le terminal affiche : **Client connecté**


https://github.com/user-attachments/assets/b396b2cc-19a1-4f2f-9aac-775854ca0856


---

## 🔁 Fonctionnement global

### 🔹 Serveur (Node.js)

* Lit le fichier `temp.csv`
* Convertit les données en JSON
* Envoie chaque ligne toutes les 3 secondes via WebSocket

### 🔹 Client (HTML)

* Se connecte au WebSocket
* Reçoit les données JSON
* Met à jour :

  * le tableau
  * les graphiques Chart.js

---

## ⚠️ Points importants

* Le fichier CSV doit contenir exactement :

```csv
mois,tmax,tmin,pluie
```

* Le serveur doit être lancé avant d’ouvrir le fichier HTML

* La connexion WebSocket doit utiliser :

```js
ws://localhost:5002
```

---

## 🚀 Améliorations possibles

* Ajouter une base de données (MongoDB)
* Ajouter une API REST
* Améliorer le design avec Bootstrap ou Tailwind
* Ajouter des filtres (par mois, par température…)
* Déployer le projet en ligne

---

## 🧠 Conclusion

Ce TP permet de comprendre comment mettre en place une application web dynamique en temps réel.
L’utilisation des WebSockets permet une communication directe et rapide entre le serveur et le client, sans rechargement de la page.

---
