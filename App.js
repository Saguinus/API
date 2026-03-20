// Se importa el módulo Express para crear el servidor
const express = require ("express");
// Se importa la función de conexión a la base de datos
const dbconnect = require("./config");
// Se importa el modelo de usuario
const ModelUser = require("./models");
// Se crea la aplicación principal de Express
const app = express();
// Se crea un enrutador para manejar las rutas
    const router = express.Router();
// Middleware que permite recibir datos en formato JSON
    app.use(express.json());
// Ruta POST para crear un nuevo usuario
    router.post("/registro", async (req, res) => {
    // Se obtiene la información enviada desde el cliente (Postman)
    const body = req.body;
    // Se crea un nuevo usuario en la base de datos con esos datos
    const respuesta = await ModelUser.create(body);
    // Se envía la respuesta al cliente con el usuario creado
    res.send(respuesta);
});
// Se le indica a la aplicación que use las rutas definidas
    app.use(router);
// Se inicia el servidor en el puerto 3005
    app.listen(3005, () => {
    console.log("Servidor en puerto 3005");
});
// Se ejecuta la conexión a la base de datos
    dbconnect();