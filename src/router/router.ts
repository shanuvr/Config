import express, { Router } from "express"
import test from "node:test"
const router = express.Router()
router.get("/test",test)
export default Router