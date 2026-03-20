const pool = require("./db");

module.exports = async (req, res) => {

const url = req.url.split("/api/")[1];
const catalogo = url.split("/")[0];

const tablas = ["productos","conceptos","destinos","unidades"];

if(!tablas.includes(catalogo)){
return res.status(400).json({error:"Catálogo inválido"});
}

try{

if(req.method==="GET"){
const [rows] = await pool.query(`SELECT * FROM ${catalogo}`);
return res.json(rows);
}

if(req.method==="POST"){
const {nombre,descripcion} = req.body;

const [result] = await pool.query(
`INSERT INTO ${catalogo} (nombre, descripcion) VALUES (?,?)`,
[nombre,descripcion]
);

return res.json({id:result.insertId});
}

}catch(error){
res.status(500).json({error:error.message});
}

};