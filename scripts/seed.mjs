import fs from 'node:fs';
const {SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY:key}=process.env;
if(!SUPABASE_URL||!key)throw Error('Missing server credentials');
const url=new URL('/rest/v1/products',SUPABASE_URL);
const db=JSON.parse(fs.readFileSync(new URL('../data/vitanora-products.json',import.meta.url)));
const rows=db.products.map(p=>({id:p.id,payload:p,price_mad:null,stock:null,approved:false}));
const r=await fetch(url,{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'resolution=ignore-duplicates,return=minimal'},body:JSON.stringify(rows)});
if(!r.ok)throw Error('Seed failed: '+r.status);console.log('Draft catalog imported; existing records preserved');
