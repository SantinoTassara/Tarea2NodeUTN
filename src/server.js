import express from "express";

const app = express();
const PORT = 8081;

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});

app.use(express.json());

const productos = [
    {
        id: 1,
        nombre: "Producto 1",
        precio: 100,
        descripcion: "Descripcion del producto 1",
        stock: 10
    },
    {
        id: 2,
        nombre: "Producto 2",
        precio: 200,
        descripcion: "Descripcion del producto 2",
        stock: 20
    },
    {
        id: 3,
        nombre: "Producto 3",
        precio: 300,
        descripcion: "Descripcion del producto 3",
        stock: 30
    }
]

app.get("/", (req, res) => {
    res.send("<h1>Clase 2 (-_-) (°_°)</h1>");
});

app.get("/products", (req, res) => {
    res.send(productos);
});

app.get("/products/:id", (req, res) => {
    const id = req.params.id;
    const producto = productos.find((producto) => producto.id == id);
    res.send(producto);
});

app.post("/products", (req, res) => {
    const { nombre, precio, descripcion, stock } = req.body;
    const producto = {
        id: productos.length + 1,
        nombre,
        precio,
        descripcion,
        stock
    };
    productos.push(producto);
    console.log(productos);
    res.send(productos);
});

app.put("/products/:id", (req, res) => {
    const id = req.params.id;
    const producto = productos.find((producto) => producto.id == id);
    producto.nombre = req.body.nombre;
    producto.precio = req.body.precio;
    producto.descripcion = req.body.descripcion;
    producto.stock = req.body.stock;
    res.send(producto);
});

app.delete("/products/:id", (req, res) => {
    const id = req.params.id;
    const producto = productos.find((producto) => producto.id == id);
    productos.splice(productos.indexOf(producto), 1);
    res.send(productos);
});


