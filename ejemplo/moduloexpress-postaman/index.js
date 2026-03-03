const express = require('express');
const { parse } = require('ipaddr.js');
const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hola desde Express 🚀');
});

app.get('/caca', (req, res) => {
  res.send('Ruta /caca funcionando');
});

app.get('/productos', (req, res) => {
  res.status(200).json(productos);//valida
});



// Middleware JSON (debe ir antes de usarlo)
// si quiero encontrar un producto con el id
app.use(express.json());

let productos = [
  { id: 1, nombre: 'mouse', precio: 3000 },
    { id: 2, nombre: 'teclado', precio: 5000 }
];


app.get('/productos/:id', (req, res) => {
 const id =parseInt(req.params.id);
 const producto = productos.find(p=> p.id === id); 
 if(!producto){
    return  res.status(404).json({ mensaje :'producto no encontrado'}) 
 }
 res.json(producto);
});

// si quiero agregar un producto

app.post('/productos',(req,res)=>{
const {nombre,precio} =req.body;
const  nuevo ={
  id:productos.length ?  productos[productos.length -1].id +1: 1,
  nombre,
  precio
}
productos.push(nuevo);
res.status(201).json(nuevo);
})

//modificar un producto existente 
app.put('/productos/:id',(req,res)=>{
  const id =parseInt(req.params.id);
  const producto = productos.find(p => p.id === id);
   if(!producto) return  res.status(404).json({ mensaje :'producto no encontrado'}) 
   
    const {nombre,precio} =req.body;
    if(nombre) producto.nombre =nombre
    if(precio) producto.precio =precio

    res.json(producto);

})

// eliminar un producto
app.delete('/productos/:id',(req,res)=>{
  const id = parseInt(req.params.id);
  productos =productos.filter(p=> p.id !== id);
  res.status(204),send();
})


// 🚨 SIEMPRE EL 404 AL FINAL
app.use((req, res) => {
  res.status(404).send('404 - Ruta no encontrada');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
