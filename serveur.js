    const express = require('express')
const path = require('path')
const apiRoutes = require('./api/routes')
const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')))
app.use('/api', apiRoutes)
app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});
