import express from "express"
import { signup } from "../controller/authcontroller.js"
import { signin } from "../controller/authcontroller.js"
import { google } from "../controller/authcontroller.js"
const router=express.Router()
router.post("/signup",signup)
router.post("/signin",signin)
router.post("/google",google)
export default router