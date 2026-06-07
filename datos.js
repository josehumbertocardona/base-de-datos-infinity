const express = require('express');  //se invoca la libreria express//
const app = express();   // llama a todas las funciones de express de libreria//

//middelware: el uso de las librerias
app.use(express.json()); //servidor lee de html a json
app.use(express.urlencoded({ extended: true })); //de json a html

app.get('/', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send('¡hola esto es el directorio principal!');
});
app.get('/gato', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send('¡esto es la ruta dinamica de datos!'); 
});
app.get('/html', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send(`<button>enviar</button> <input type='text' placeholder='ingrese Nombre'>`);
});
app.listen(3000, () => {  //listen significa crea un servidor
  console.log('Servidor escuchando en http://localhost:3000'); //para seber si funciona o no.3000, el puerto    
});
