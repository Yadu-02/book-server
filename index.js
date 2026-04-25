
require('dotenv').config()

const express =require('express')
const cors =require('cors')
const router =require('./Routes/router')

require('./Connection/db')


//create a server using express
const bookStoreServer =express()
//enables cors in serer
bookStoreServer.use(cors())
// parse json on server
bookStoreServer.use(express.json())
//user router in server app
bookStoreServer.use(router)

//create a port for the server to be available on the web

const PORT=3000

bookStoreServer.listen(PORT,()=>{
    console.log(`Bookstore-server started running at PORT:${PORT}...and waiting for client request`);
    
})

bookStoreServer.get('/',(req,res)=>{
    res.status(200).send('<h1 style=color:red>Book store server started running succesfully...</h1>')
})
