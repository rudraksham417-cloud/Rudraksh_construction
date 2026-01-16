import express from 'express'
import cors from 'cors'
import { connectdb } from './db.js'

import Router from './routes/userRoute.js'



const app =express()
app.use(cors())
app.use('/user',Router)


app.listen(process.env.PORT,()=>{
console.log('server is running');
})

connectdb()
