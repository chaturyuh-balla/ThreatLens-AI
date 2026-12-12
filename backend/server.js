import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });
const { default: api } = await import('./routes/api.js');
const app=express();
const allowedClientOrigin=process.env.CLIENT_ORIGIN||'http://localhost:5173';
app.use(helmet());app.use(cors({origin(origin,callback){
 const isLocalDevOrigin=process.env.NODE_ENV!=='production'&&(()=>{try{const url=new URL(origin);const port=Number(url.port);return port>=5173&&port<=5199&&['localhost','127.0.0.1','[::1]'].includes(url.hostname);}catch{return false;}})();
 callback(null,!origin||origin===allowedClientOrigin||isLocalDevOrigin);
}}));app.use(express.json({limit:'40kb'}));
app.get('/api/health',(_req,res)=>res.json({status:'ok'}));
app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:true,legacyHeaders:false}));
app.use('/api',api);
app.use((err,_req,res,_next)=>{if(err instanceof SyntaxError)return res.status(400).json({error:'Invalid request body.'});if(err.name==='ZodError')return res.status(400).json({error:err.issues?.[0]?.message||'Please check the submitted details.'});console.error(err);res.status(500).json({error:'The request could not be completed. Check server configuration and try again.'});});
const port=Number(process.env.PORT)||3001;app.listen(port,()=>console.log(`ThreatLens API listening on ${port}`));
