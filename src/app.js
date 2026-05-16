const express = require('express');
const app = express();

// const {publiRoutes}= require('./routes/publiRoutes');

const port = process.env.PORT || 3000; 

app.get('/',(req,res)=>{
  res.send('respuesta desde Express')
} )


app.use(express.static(__dirname + "/public"))

app.set('view engine' , 'ejs')

app.set("views",__dirname + "/views");




// app.use((req,res,next)=>{
//   res.status(404).render("404",{
//             titulo:'error 404'
//         }) 
// });



app.use('/', require("./routes/publiRoutes"));



app.listen(port, ()=>{
  console.log('servidor por el puerto', port)
})
