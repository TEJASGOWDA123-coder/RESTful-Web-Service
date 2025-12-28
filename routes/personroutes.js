import express from 'express';
import { getpersoncontroller, createpersoncontroller, updatepersoncontroller, deletepersoncontroller } from '../controllers/personcontroller.js';
const personroutes = express.Router();

personroutes.get('/person',getpersoncontroller);
personroutes.post('/person',createpersoncontroller);
personroutes.put('/person/:id',updatepersoncontroller);
personroutes.delete('/person/:id',deletepersoncontroller);

export default personroutes;