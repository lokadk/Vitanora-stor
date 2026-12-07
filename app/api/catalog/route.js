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
    const products = rows.map(row => {
      const p = row.payload;
      if (!p || typeof p !== 'object' || Array.isArray(p) || !row.id || typeof p.commercial_name !== 'string' || typeof p.brand !== 'string' || !['name','main_ingredient_group','benefits','warnings'].every(k => ['ar','fr','en'].every(l => typeof p[k]?.[l] === 'string' && p[k][l].trim())) || typeof p.source?.manufacturer_catalog !== 'string' || !/^https:\/\//i.test(p.source.manufacturer_catalog)) throw new Error('Invalid approved product');
      return {...p,id:row.id,price_mad:row.price_mad,stock:row.stock};
    });
    return Response.json({products},{headers});
  } catch {
    return Response.json({error:'Catalog unavailable'},{status:503,headers});
  }
}
