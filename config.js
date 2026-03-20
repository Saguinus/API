// Se importa la librería mongoose para trabajar con MongoDB
const mongoose = require("mongoose");

// Se define una función asíncrona para conectar a la base de datos
const dbconnect = async () => {
    try {
        // Se realiza la conexión a MongoDB
        // 127.0.0.1 = localhost
        // 27017 = puerto por defecto de MongoDB
        // loginAdso = nombre de la base de datos
        await mongoose.connect("mongodb://localhost:27017/API");

        // Mensaje en consola si la conexión es exitosa
        console.log("Base de datos conectada");
    } catch (error) {
        // Si ocurre un error, se muestra en consola
        console.log(error);
    }
};

// Se exporta la función para poder usarla en otros archivos (como app.js)
module.exports = dbconnect;