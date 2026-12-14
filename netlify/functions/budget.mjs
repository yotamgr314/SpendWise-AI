import {analyzeBudget} from '../../lib/budget.mjs';
export default async (request)=>{
 const response=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
 if(request.method!=='POST')return response({error:'Method not allowed'},405);
 try{const raw=await request.text();if(raw.length>150000)return response({error:'Payload too large'},413);return response(analyzeBudget(JSON.parse(raw)));}catch{return response({error:'Invalid budget input'},400);}
};
