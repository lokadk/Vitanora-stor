export const dynamic = 'force-dynamic';
export async function GET() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const headers = {'Cache-Control':'no-store'};
  if (!url || !key) return Response.json({error:'Catalog unavailable'}, {status:503,headers});
  try {
    const endpoint = new URL('/rest/v1/products', url);
    endpoint.search = new URLSearchParams({select:'id,payload,price_mad,stock',approved:'eq.true',order:'id.asc',limit:'1000'}).toString();
    const result = await fetch(endpoint, {headers:{apikey:key},cache:'no-store',signal:AbortSignal.timeout(8000)});
    if (!result.ok) throw new Error('Catalog request failed');
    const rows = await result.json();
    if (!Array.isArray(rows)) throw new Error('Invalid catalog');
    return Response.json({products:rows.map(row=>({...row.payload,id:row.id,price_mad:row.price_mad,stock:row.stock}))},{headers});
  } catch {
    return Response.json({error:'Catalog unavailable'},{status:503,headers});
  }
}
