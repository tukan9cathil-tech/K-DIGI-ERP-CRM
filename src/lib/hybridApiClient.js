// Helper Sinkronisasi Hybrid Offline (LocalStorage) & Online Cloud Backend API
export async function pushHybridState(config, payload) {
  if (!config || config.mode === 'offline' || !config.baseUrl || !config.apiKey) {
    return { ok: false, reason: 'offline_or_unconfigured' };
  }
  const cleanUrl = config.baseUrl.replace(/\/$/, '');
  const endpoint = config.provider === 'supabase'
    ? `${cleanUrl}/rest/v1/${config.tableName || 'kiblat_cloud_state'}?on_conflict=workspace_id`
    : `${cleanUrl}/sync`;
  const headers = config.provider === 'supabase'
    ? {
        'Content-Type': 'application/json',
        'apikey': config.apiKey,
        'Authorization': `Bearer ${config.apiKey}`,
        'Prefer': 'resolution=merge-duplicates,return=minimal'
      }
    : {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`
      };
  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      workspace_id: config.workspaceId || 'kiblat-main-project',
      updated_at: new Date().toISOString(),
      data: payload
    })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return { ok: true };
}

export async function pullHybridState(config) {
  if (!config || !config.baseUrl || !config.apiKey) {
    throw new Error('URL atau API Key belum dikonfigurasi');
  }
  const cleanUrl = config.baseUrl.replace(/\/$/, '');
  const ws = encodeURIComponent(config.workspaceId || 'kiblat-main-project');
  const endpoint = config.provider === 'supabase'
    ? `${cleanUrl}/rest/v1/${config.tableName || 'kiblat_cloud_state'}?workspace_id=eq.${ws}&select=*`
    : `${cleanUrl}/sync?workspace_id=${ws}`;
  const headers = config.provider === 'supabase'
    ? { 'apikey': config.apiKey, 'Authorization': `Bearer ${config.apiKey}` }
    : { 'Authorization': `Bearer ${config.apiKey}` };
  const res = await fetch(endpoint, { method: 'GET', headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  return Array.isArray(json) ? json[0]?.data : json?.data;
}
