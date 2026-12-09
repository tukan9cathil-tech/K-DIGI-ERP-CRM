// Cloudflare Worker API untuk KIBLAT DigiPropherty + Cloudflare D1
export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Content-Type': 'application/json'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    try {
      const url = new URL(request.url);
      if (url.pathname !== '/sync') {
        return new Response(JSON.stringify({ ok: true, service: 'KIBLAT D1 Sync API' }), { headers: corsHeaders });
      }

      // Validasi Bearer Token sederhana (sesuaikan dengan API Key di Power Admin)
      const authHeader = request.headers.get('Authorization') || '';
      if (env.API_KEY && authHeader !== `Bearer ${env.API_KEY}`) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders });
      }

      if (request.method === 'GET') {
        const ws = url.searchParams.get('workspace_id') || 'kiblat-main-project';
        const row = await env.DB.prepare(
          'SELECT workspace_id, data_json, updated_at FROM kiblat_cloud_state WHERE workspace_id = ?'
        ).bind(ws).first();

        if (!row) {
          return new Response(JSON.stringify({ data: null }), { headers: corsHeaders });
        }

        return new Response(JSON.stringify({
          workspace_id: row.workspace_id,
          updated_at: row.updated_at,
          data: JSON.parse(row.data_json)
        }), { headers: corsHeaders });
      }

      if (request.method === 'POST') {
        const body = await request.json();
        const ws = body.workspace_id || 'kiblat-main-project';
        const updatedAt = body.updated_at || new Date().toISOString();
        const dataJson = JSON.stringify(body.data || {});

        await env.DB.prepare(
          `INSERT INTO kiblat_cloud_state (workspace_id, data_json, updated_at)
           VALUES (?, ?, ?)
           ON CONFLICT(workspace_id) DO UPDATE SET
             data_json = excluded.data_json,
             updated_at = excluded.updated_at`
        ).bind(ws, dataJson, updatedAt).run();

        await env.DB.prepare(
          'INSERT INTO d1_audit_log (workspace_id, event_type, created_at) VALUES (?, ?, ?)'
        ).bind(ws, 'SYNC_PUSH', updatedAt).run();

        return new Response(JSON.stringify({ ok: true, workspace_id: ws, updated_at: updatedAt }), { headers: corsHeaders });
      }

      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: corsHeaders });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), { status: 500, headers: corsHeaders });
    }
  }
};