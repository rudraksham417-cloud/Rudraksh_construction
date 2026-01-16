import express from 'express'
import { adminLogin } from '../controllers/userController'


const router = express.Router()
router.post('/adminlogin',adminLogin)

export default router