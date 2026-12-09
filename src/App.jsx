import React, { useState, useMemo, useEffect } from 'react';
import { 
  Home, Building2, Users, FileText, Calculator, TrendingUp, 
  ShieldCheck, LogIn, UserPlus, LogOut, CheckCircle2, 
  Printer, Download, Upload, Plus, Trash2, 
  PhoneCall, CreditCard, HardHat, Package, BarChart3, 
  Layers, Award, Sparkles, MapPin, Menu, X, ArrowLeft, 
  Image as ImageIcon, Tag, Eye, Lock
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend 
} from 'recharts';
import { pushHybridState, pullHybridState } from './lib/hybridApiClient';

const INITIAL_CATALOG = [
  { id: 'cat-1', name: 'Tipe Emerald 45/84', lb: 45, lt: 84, bedrooms: 2, bathrooms: 1, carport: 1, priceKPR: 485000000, priceCashTempo: 465000000, priceInHouse: 475000000, promo: 'Free Biaya KPR & Kanopi', discount: 15000000, specs: 'Pondasi Batu Kali, Dinding Bata Merah, Atap Baja Ringan, Lantai Granit 60x60', imageUrl: '' },
  { id: 'cat-2', name: 'Tipe Sapphire 60/105', lb: 60, lt: 105, bedrooms: 3, bathrooms: 2, carport: 1, priceKPR: 690000000, priceCashTempo: 660000000, priceInHouse: 675000000, promo: 'Subsidi DP 5% + Smart Door Lock', discount: 25000000, specs: 'Pondasi Footplate, Dinding Hebel Plester Aci, Kusen Aluminium, Sanitair Toto', imageUrl: '' },
  { id: 'cat-3', name: 'Tipe Royal Diamond 90/120 (2 Lantai)', lb: 90, lt: 120, bedrooms: 4, bathrooms: 3, carport: 2, priceKPR: 1150000000, priceCashTempo: 1090000000, priceInHouse: 1120000000, promo: 'Free BPHTB, AJB & AC 2 Unit', discount: 45000000, specs: 'Struktur Beton Bertulang, 2 Lantai Mewah, Balkon Kaca Tempered, Solar Water Heater', imageUrl: '' }
];

const INITIAL_UNITS = [
  { id: 'u-1', block: 'A-01', catalogId: 'cat-1', customPrice: null, salesStatus: 'Sold', buildStatus: 'Hand Over', contractor: 'CV. Karya Mandiri', progress: 100 },
  { id: 'u-2', block: 'A-02', catalogId: 'cat-1', customPrice: null, salesStatus: 'Sold', buildStatus: 'Selesai', contractor: 'CV. Karya Mandiri', progress: 100 },
  { id: 'u-3', block: 'A-03', catalogId: 'cat-1', customPrice: null, salesStatus: 'Tersedia', buildStatus: 'Sedang Dibangun', contractor: 'CV. Karya Mandiri', progress: 65 },
  { id: 'u-4', block: 'B-01', catalogId: 'cat-2', customPrice: null, salesStatus: 'Sold', buildStatus: 'Revisi', contractor: 'PT. Bangun Persada', progress: 92 },
  { id: 'u-5', block: 'B-02', catalogId: 'cat-2', customPrice: null, salesStatus: 'Tersedia', buildStatus: 'Sedang Dibangun', contractor: 'PT. Bangun Persada', progress: 55 },
  { id: 'u-6', block: 'C-01', catalogId: 'cat-3', customPrice: null, salesStatus: 'Tersedia', buildStatus: 'Belum Dibangun', contractor: '-', progress: 0 }
];

const INITIAL_USERS = [
  { id: 'acc-power-admin', label: 'Power Admin', email: 'poweradmin@kiblatpro.id', phone: '6281200000001', password: 'KIBLAT-ADMIN-2026', role: 'power_admin', subRole: 'Full System Control', status: 'Aktif' }
];

const CURVA_S_DATA = [
  { bulan: 'Jul', rencana: 12, realisasi: 10 },
  { bulan: 'Agu', rencana: 28, realisasi: 26 },
  { bulan: 'Sep', rencana: 45, realisasi: 48 },
  { bulan: 'Okt', rencana: 65, realisasi: 64 },
  { bulan: 'Nov', rencana: 82, realisasi: 80 },
  { bulan: 'Des', rencana: 100, realisasi: 94 }
];

const formatRupiah = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num || 0);

const HouseCardVisual = ({ item, typeIndex = 0 }) => {
  const palettes = [
    { roof: '#059669', roofDark: '#047857', wall: '#f8fafc', wallSide: '#e2e8f0' },
    { roof: '#2563eb', roofDark: '#1d4ed8', wall: '#f8fafc', wallSide: '#cbd5e1' },
    { roof: '#d97706', roofDark: '#b45309', wall: '#fffbeb', wallSide: '#fef3c7' }
  ];
  const p = palettes[typeIndex % palettes.length];
  return (
    <div className="relative w-full h-48 bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
      {item.imageUrl ? (
        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover object-center" />
      ) : (
        <svg viewBox="0 0 300 200" className="w-full h-full p-3">
          <polygon points="150,185 260,135 150,85 40,135" fill="#1e293b" />
          <polygon points="150,155 215,125 215,85 150,115" fill={p.wallSide} />
          <polygon points="150,155 95,130 95,90 150,115" fill={p.wall} />
          <polygon points="150,55 225,85 150,118" fill={p.roofDark} />
          <polygon points="150,55 85,88 150,118" fill={p.roof} />
        </svg>
      )}
      <div className="absolute bottom-2 right-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">LB {item.lb} / LT {item.lt}</div>
    </div>
  );
};

export default function App() {
  const loadLocal = (key, fallback) => {
    try {
      const saved = localStorage.getItem(`kiblat_dp_${key}`);
      return saved ? JSON.parse(saved) : fallback;
    } catch { return fallback; }
  };

  const [activeTab, setActiveTab] = useState('home');
  const [pageHistory, setPageHistory] = useState(['home']);
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [masterPasscode, setMasterPasscode] = useState(() => loadLocal('masterPasscode', 'KIBLAT-MASTER-99'));
  const [catalog, setCatalog] = useState(() => loadLocal('catalog', INITIAL_CATALOG));
  const [units, setUnits] = useState(() => loadLocal('units', INITIAL_UNITS));
  const [users, setUsers] = useState(() => loadLocal('users', INITIAL_USERS));
  const [socialLinks, setSocialLinks] = useState(() => loadLocal('socialLinks', { fbLabel: '@agro kiara house', fbUrl: 'https://facebook.com', igLabel: '@tukan9cathil', igUrl: 'https://instagram.com/tukan9cathil', threadsLabel: '@tukan9cathil', threadsUrl: 'https://threads.net/@tukan9cathil' }));
  const [apiConfig, setApiConfig] = useState(() => loadLocal('apiConfig', {
    mode: 'hybrid',
    provider: 'cloudflare_d1',
    baseUrl: import.meta.env.VITE_SUPABASE_URL || '',
    apiKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
    tableName: 'kiblat_cloud_state',
    workspaceId: 'kiblat-main-project',
    autoSync: true
  }));
  const [syncBadge, setSyncBadge] = useState('Offline Lokal Siap');
  const [simCatalogId, setSimCatalogId] = useState(INITIAL_CATALOG[0].id);
  const [simMethod, setSimMethod] = useState('KPR');
  const [printDoc, setPrintDoc] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const navigateTo = (tab) => {
    if (tab !== activeTab) {
      setPageHistory(prev => [...prev, tab]);
      setActiveTab(tab);
    }
  };

  const handleGoBack = () => {
    if (pageHistory.length > 1) {
      const copy = [...pageHistory]; copy.pop();
      setPageHistory(copy); setActiveTab(copy[copy.length - 1]);
    } else setActiveTab('home');
  };

  // Menyimpan data input otomatis ke memori lokal browser & auto-sync ke Cloud API bila dikonfigurasi
  useEffect(() => {
    try {
      localStorage.setItem('kiblat_dp_catalog', JSON.stringify(catalog));
      localStorage.setItem('kiblat_dp_units', JSON.stringify(units));
      localStorage.setItem('kiblat_dp_users', JSON.stringify(users));
      localStorage.setItem('kiblat_dp_socialLinks', JSON.stringify(socialLinks));
      localStorage.setItem('kiblat_dp_masterPasscode', JSON.stringify(masterPasscode));
      localStorage.setItem('kiblat_dp_apiConfig', JSON.stringify(apiConfig));
    } catch {}

    if (apiConfig.mode !== 'offline' && apiConfig.autoSync && apiConfig.baseUrl && apiConfig.apiKey) {
      const t = setTimeout(async () => {
        try {
          await pushHybridState(apiConfig, { catalog, units, users, socialLinks, masterPasscode });
          setSyncBadge(`Cloud Synced ${new Date().toLocaleTimeString('id-ID')}`);
        } catch {
          setSyncBadge('Offline Fallback');
        }
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [catalog, units, users, socialLinks, masterPasscode, apiConfig]);

  const simulationResult = useMemo(() => {
    const selectedCat = catalog.find(c => c.id === simCatalogId) || catalog[0];
    let basePrice = selectedCat.priceKPR;
    if (simMethod === 'Cash Tempo') basePrice = selectedCat.priceCashTempo;
    if (simMethod === 'InHouse') basePrice = selectedCat.priceInHouse;
    const netPrice = Math.max(0, basePrice - (selectedCat.discount || 0));
    const dpTotal = netPrice * 0.2;
    const loanPrincipal = Math.max(0, netPrice - dpTotal);
    const tenorMonths = simMethod === 'KPR' ? 180 : simMethod === 'Cash Tempo' ? 12 : 36;
    const monthlyInstallment = loanPrincipal / tenorMonths;
    return { selectedCat, basePrice, netPrice, dpTotal, tenorMonths, monthlyInstallment };
  }, [catalog, simCatalogId, simMethod]);

  const handlePrintNow = (title) => {
    try { window.print(); } catch {}
    const el = document.getElementById('printable-area');
    if (!el) return;
    const htmlDoc = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title></head><body style="font-family:sans-serif;padding:24px">${el.innerHTML}<script>window.onload=function(){window.print();}<\/script></body></html>`;
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${title.replace(/[^a-zA-Z0-9]/g, '_')}.html`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden pb-20 md:pb-6">
      {toast && <div className="fixed top-16 md:top-auto md:bottom-4 left-4 right-4 md:left-auto md:right-4 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-lg">{toast}</div>}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
        <strong onClick={() => navigateTo('home')} className="cursor-pointer font-extrabold text-sm sm:text-base truncate">KIBLAT <span className="text-emerald-600">DigiPropherty</span></strong>
        <div className="hidden md:flex gap-2">
          {['home', 'catalog', 'siteplan', 'simulation', 'dashboard'].map(t => (
            <button key={t} onClick={() => navigateTo(t)} className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize ${activeTab === t ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600'}`}>{t}</button>
          ))}
        </div>
        <div className="flex gap-1.5 shrink-0">
          {currentUser ? (
            <button onClick={() => { setCurrentUser(null); navigateTo('home'); }} className="bg-rose-50 text-rose-600 px-3 py-1.5 rounded-lg text-xs font-bold">Keluar</button>
          ) : (
            <>
              <button onClick={() => { setAuthMode('register'); setShowAuthModal(true); }} className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg text-xs font-bold">Daftar</button>
              <button onClick={() => { setAuthMode('login'); setShowAuthModal(true); }} className="bg-slate-900 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold">Login</button>
            </>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-3.5 sm:p-6 space-y-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-4">
              <h1 className="text-3xl font-extrabold">KIBLAT DigiPropherty Management System</h1>
              <p className="text-xs text-slate-300">Platform Digital Developer Properti Multi-Platform dengan Penyimpanan Hybrid Offline Lokal &amp; Cloud Backend API.</p>
              <div className="flex flex-wrap gap-2">
                <a href={socialLinks.fbUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-blue-600 rounded-lg text-xs font-bold">FB: {socialLinks.fbLabel}</a>
                <a href={socialLinks.igUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-pink-600 rounded-lg text-xs font-bold">IG: {socialLinks.igLabel}</a>
                <a href={socialLinks.threadsUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-slate-700 rounded-lg text-xs font-bold">Threads: {socialLinks.threadsLabel}</a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="grid md:grid-cols-3 gap-6">
            {catalog.map((item, idx) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border space-y-3">
                <HouseCardVisual item={item} typeIndex={idx} />
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-xs text-slate-500">{item.specs}</p>
                <div className="text-xs font-bold text-emerald-700">KPR: {formatRupiah(item.priceKPR)}</div>
                <button onClick={() => { setSimCatalogId(item.id); navigateTo('simulation'); }} className="w-full bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold">Simulasi &amp; Pesan</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'siteplan' && (
          <div className="bg-slate-900 p-6 rounded-3xl grid grid-cols-2 sm:grid-cols-3 gap-4">
            {units.map(u => (
              <div key={u.id} onClick={() => { if (u.salesStatus === 'Tersedia') { setSimCatalogId(u.catalogId); navigateTo('simulation'); } }}
                className={`p-4 rounded-2xl border-2 text-white ${u.salesStatus === 'Tersedia' ? 'border-emerald-500 bg-slate-800 cursor-pointer' : 'border-rose-500/40 bg-slate-800/40'}`}>
                <strong className="block">Blok {u.block} ({u.salesStatus})</strong>
                <span className="text-xs text-slate-300">{u.buildStatus} - {u.progress}%</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'simulation' && (
          <div className="bg-white p-6 rounded-2xl border space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold">Simulasi Harga & Kredit</h3>
              <button onClick={() => setPrintDoc({ type: 'SIMULASI HARGA', data: simulationResult })} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1"><Printer className="w-4 h-4" /> Print / PDF</button>
            </div>
            <div className="p-4 bg-slate-900 text-white rounded-xl text-xs space-y-2">
              <div className="flex justify-between"><span>Harga Netto:</span><strong>{formatRupiah(simulationResult.netPrice)}</strong></div>
              <div className="flex justify-between text-emerald-400"><span>Angsuran ({simulationResult.tenorMonths}x):</span><strong>{formatRupiah(simulationResult.monthlyInstallment)}/bln</strong></div>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          !currentUser ? (
            <div className="bg-white p-8 rounded-2xl border text-center space-y-3">
              <p className="font-bold text-sm">Silakan masuk sesuai jenis akun Anda</p>
              <button onClick={() => setShowAuthModal(true)} className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold">Pilih Portal Login</button>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-2xl border space-y-6">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="font-bold">Dashboard {currentUser.label} ({currentUser.subRole})</h3>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">{syncBadge}</span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CURVA_S_DATA}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bulan" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="rencana" stroke="#6366f1" fillOpacity={0} />
                    <Area type="monotone" dataKey="realisasi" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {currentUser.role === 'power_admin' && (
                <div className="border-t pt-4 space-y-3 text-xs">
                  <h4 className="font-bold text-sm">Pengaturan Hybrid Backend API (Offline Lokal &amp; Online Cloud)</h4>
                  <div className="grid sm:grid-cols-3 gap-2">
                    <select value={apiConfig.mode} onChange={(e) => setApiConfig({ ...apiConfig, mode: e.target.value })} className="p-2 border rounded-xl bg-white font-semibold">
                      <option value="hybrid">Hybrid (Offline + Cloud)</option>
                      <option value="offline">Offline Lokal Saja</option>
                      <option value="cloud">Cloud API Prioritas</option>
                    </select>
                    <input value={apiConfig.baseUrl} onChange={(e) => setApiConfig({ ...apiConfig, baseUrl: e.target.value })} placeholder="Base URL (Supabase / REST API)" className="p-2 border rounded-xl font-mono" />
                    <input type="password" value={apiConfig.apiKey} onChange={(e) => setApiConfig({ ...apiConfig, apiKey: e.target.value })} placeholder="API Key / Anon Key" className="p-2 border rounded-xl font-mono" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await pushHybridState(apiConfig, { catalog, units, users, socialLinks, masterPasscode });
                          setSyncBadge(`Cloud Synced ${new Date().toLocaleTimeString('id-ID')}`);
                          showToast('Data berhasil dikirim ke Cloud Backend!');
                        } catch (e) { showToast('Gagal sync Cloud: ' + e.message); }
                      }}
                      className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold"
                    >
                      Push ke Cloud
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          const data = await pullHybridState(apiConfig);
                          if (data?.catalog) setCatalog(data.catalog);
                          if (data?.units) setUnits(data.units);
                          if (data?.users) setUsers(data.users);
                          if (data?.socialLinks) setSocialLinks(data.socialLinks);
                          if (data?.masterPasscode) setMasterPasscode(data.masterPasscode);
                          setSyncBadge(`Cloud Pulled ${new Date().toLocaleTimeString('id-ID')}`);
                          showToast('Data berhasil dimuat dari Cloud Backend!');
                        } catch (e) { showToast('Gagal memuat Cloud: ' + e.message); }
                      }}
                      className="bg-slate-900 text-white px-4 py-2 rounded-xl font-bold"
                    >
                      Pull dari Cloud
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </main>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t px-1 py-1.5">
        <div className="grid grid-cols-5 gap-1">
          {['home', 'catalog', 'siteplan', 'simulation', 'dashboard'].map(t => (
            <button key={t} onClick={() => navigateTo(t)} className={`py-2 rounded-xl text-[10px] font-bold capitalize ${activeTab === t ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500'}`}>{t}</button>
          ))}
        </div>
      </nav>

      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold">{authMode === 'login' ? 'Login Sistem' : 'Daftar Akun Baru'}</h3>
              <button onClick={() => setShowAuthModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl">
              <button type="button" onClick={() => setAuthMode('login')} className={`py-1.5 rounded-lg text-xs font-bold ${authMode === 'login' ? 'bg-white shadow-sm' : 'text-slate-500'}`}>Login</button>
              <button type="button" onClick={() => setAuthMode('register')} className={`py-1.5 rounded-lg text-xs font-bold ${authMode === 'register' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500'}`}>Sign Up</button>
            </div>
            {authMode === 'login' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const idVal = e.target.identifier.value.trim().toLowerCase();
                  const passVal = e.target.password.value.trim();
                  const found = users.find(u => u.email.toLowerCase() === idVal || u.phone.includes(idVal));
                  if (!found) {
                    showToast('Akun belum terdaftar. Silakan Sign Up terlebih dahulu.');
                    return;
                  }
                  if (passVal === found.password || passVal === masterPasscode) {
                    setCurrentUser(found);
                    setShowAuthModal(false);
                    navigateTo('dashboard');
                    showToast(`Masuk sebagai ${found.label}`);
                  } else {
                    showToast('Password atau Master Key salah!');
                  }
                }}
                className="space-y-3"
              >
                <input name="identifier" required placeholder="Email atau No. WhatsApp" className="w-full px-3.5 py-2.5 rounded-xl border text-xs" />
                <input name="password" type="password" required placeholder="Password / Master Key" className="w-full px-3.5 py-2.5 rounded-xl border text-xs" />
                <button type="submit" className="w-full bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-bold">Masuk Sekarang</button>
              </form>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.target);
                  const newAcc = {
                    id: `acc-${Date.now()}`,
                    label: fd.get('fullName'),
                    email: fd.get('email'),
                    phone: fd.get('phone'),
                    password: fd.get('password'),
                    role: fd.get('role'),
                    subRole: fd.get('subRole'),
                    status: 'Aktif'
                  };
                  setUsers([...users, newAcc]);
                  setCurrentUser(newAcc);
                  setShowAuthModal(false);
                  navigateTo(newAcc.role === 'user_umum' ? 'catalog' : 'dashboard');
                  showToast('Pendaftaran berhasil!');
                }}
                className="space-y-2.5"
              >
                <input name="fullName" required placeholder="Nama Lengkap" className="w-full px-3 py-2 rounded-xl border text-xs" />
                <input name="email" type="email" required placeholder="Email Aktif" className="w-full px-3 py-2 rounded-xl border text-xs" />
                <input name="phone" required placeholder="No. WhatsApp" className="w-full px-3 py-2 rounded-xl border text-xs" />
                <input name="password" type="password" required placeholder="Buat Password" className="w-full px-3 py-2 rounded-xl border text-xs" />
                <select name="role" className="w-full px-3 py-2 rounded-xl border text-xs bg-white">
                  <option value="user_umum">User Umum / Konsumen</option>
                  <option value="marketing">Marketing</option>
                  <option value="manager_marketing">Manager Marketing</option>
                  <option value="site_manager">Site Manager</option>
                  <option value="admin_umum">Admin Umum</option>
                  <option value="admin_keuangan">Admin Keuangan</option>
                  <option value="owner">Owner</option>
                  <option value="power_admin">Power Admin</option>
                </select>
                <input name="subRole" defaultValue="Umum" placeholder="Divisi / Keterangan" className="w-full px-3 py-2 rounded-xl border text-xs" />
                <button type="submit" className="w-full bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-bold">Daftar &amp; Masuk</button>
              </form>
            )}
          </div>
        </div>
      )}

      {printDoc && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 space-y-4" id="printable-area">
            <div className="flex justify-between items-center print:hidden">
              <button onClick={() => handlePrintNow(printDoc.type)} className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">Print / Save PDF</button>
              <button onClick={() => { setPrintDoc(null); navigateTo('home'); }} className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold">Back to Home</button>
              <button onClick={() => setPrintDoc(null)} className="bg-slate-200 px-3 py-2 rounded-xl text-xs font-bold">Tutup</button>
            </div>
            <h3 className="font-bold text-lg border-b pb-2">PT. KIBLAT PROPERTI NUSANTARA</h3>
            <pre className="text-xs bg-slate-50 p-3 rounded-xl overflow-auto">{JSON.stringify(printDoc.data, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
