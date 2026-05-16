/**get index */

const getIndex = (req, res) => {
  res.render('index', {
    titulo: 'este es el index',
    descripcion: 'Vamos a seguir trabajando en los demás documentos .ejs'
  })
}




/**get servicios */

const getServicios = (req, res) => {
  res.render('servicios', {
    titulo: 'estos son los servicios',

    servicios: [
      {
        id: 1,
        nombre: 'Servicio 1',
        descripcion: "Servicio a domicilio"
      },
      {
        id: 2,
        nombre: 'Servicio 2',
        descripcion: "Servicio de atención al cliente"
      },
      {
        id: 3,
        nombre: 'Servicio 3',
        descripcion: "Gesión de devoluciones"
      },
      {
        id: 4,
        nombre: 'Servicio 4',
        descripcion: "Seguimiento de pedidos"
      },

    ]
  })
}


const getAllProducts = async () => {

  try {
    let resp = await fetch('https://fakestoreapi.com/products');

    if (!resp.ok) {
      /**sin el new Error me deciía "Expected an error object to be thrown" */
      throw new Error(`Error: ${resp.status}`);
    }

    const data = await resp.json();
    // console.log(data);
    return data;
  }

  catch (error) {
    console.error(error)
  }
}



/**get productos */

const getProductos = async (req, res) => {

  const productosReales = await getAllProducts();
  res.render('productos', {
    titulo: 'Productos de la API FakeStore',
    productos: productosReales
  });
};





/**get login */


const getLogin = (req,res)=>{
  res.render('login',{
    titulo:'LOG IN',
    email: 'Email',
    contraseña: 'Contraseña',
    botonLogin: 'Log in'

    })
};




const getRegistro = (req,res)=>{
  res.render('registro',{
    titulo:'Formulario de registro',
    nombre: 'Nombre:',
    apellido: 'Apellido:',
    edad: 'Edad:',
    email: 'Email',
    contraseña: 'Contraseña',
    telefono: 'Teléfono',
    botonSubmit: 'Enviar'
    })
};





module.exports = { getIndex, getServicios, getProductos, getLogin, getRegistro};


