# VITANORA deployment (draft)
1. Create a Supabase project and run supabase/migrations/001_catalog.sql in SQL Editor once.
2. Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and ADMIN_API_TOKEN (random 32+ characters) in server environment only. Never commit secrets.
3. Run node --env-file=.env.local scripts/seed.mjs with Node 22.
4. Admin API: GET /api/admin/products with Authorization: Bearer TOKEN; PATCH same endpoint with JSON {id:"VT-001",price_mad:100,stock:5}. Example values only. This does not approve a product.
5. n8n can call these endpoints with stored credentials, after supplier data validation. Do not publish claims automatically.
6. Import repository into Vercel, choose development branch for preview, configure server variables, run build. No live deployment has been performed.
The existing catalog UI uses local draft JSON; the API is separate and does not yet synchronize the UI. No checkout or customer data collection. Review every label, legal status, claim and image license before commercial release.
