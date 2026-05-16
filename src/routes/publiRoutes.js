const express=require("express");
const route=express.Router();


const {getIndex, getServicios, getProductos, getLogin, getRegistro} = require('../controllers/publicControllers');

route.get('/index', getIndex);

route.get('/servicios', getServicios);

route.get('/productos', getProductos);

  

  //   productos: [
  //   {
  //     id:1,
  //     nombre: 'producto 1',
  //     descripcion: "Esta es la descripción del producto 1"
  //   },
  //   {
  //     id:2,
  //     nombre: 'producto 2',
  //     descripcion: "Esta es la descripción del producto 2"
  //   },
  //   {
  //     id:3,
  //     nombre: 'producto 3',
  //     descripcion: "Esta es la descripción del producto 3"
  //   },
  //   {
  //     id:4,
  //     nombre: 'producto 4',
  //     descripcion: "Esta es la descripción del producto 4"
  //   },
  //   {
  //     id:5,
  //     nombre: 'producto 5',
  //     descripcion: "Esta es la descripción del producto 5"
  //   }

  // ]



route.get('/login', getLogin);

route.get('/registro', getRegistro);

module.exports=route;