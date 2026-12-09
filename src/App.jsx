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
  { id: 'acc-power-admin', label: 'Power Admin', email: 'poweradmin@kiblatpro.id', phone: '6281200000001', password: 'KIBLAT-ADMIN-2026', role: 'power_admin', subRole: 'Full System Control', status: 'Aktif' },
  { id: 'acc-admin-umum', label: 'Admin Umum', email: 'adminumum@kiblatpro.id', phone: '6281200000002', password: 'KIBLAT-UMUM-2026', role: 'admin_umum', subRole: 'Proyek, Penjualan & Logistik', status: 'Aktif' },
  { id: 'acc-finance', label: 'Admin Keuangan', email: 'keuangan@kiblatpro.id', phone: '6281200000003', password: 'KIBLAT-FIN-2026', role: 'admin_keuangan', subRole: 'Finance & Kas Developer', status: 'Aktif' },
  { id: 'acc-mkt-int', label: 'Marketing Internal', email: 'mkt.internal@kiblatpro.id', phone: '6281200000004', password: 'KIBLAT-MKT-2026', role: 'marketing', subRole: 'Internal', status: 'Aktif' },
  { id: 'acc-mkt-ext', label: 'Marketing External', email: 'mkt.external@kiblatpro.id', phone: '6281200000005', password: 'KIBLAT-MKT-2026', role: 'marketing', subRole: 'External / Freelance', status: 'Aktif' },
  { id: 'acc-mkt-agn', label: 'Agency Properti', email: 'agency@kiblatpro.id', phone: '6281200000006', password: 'KIBLAT-MKT-2026', role: 'marketing', subRole: 'Agency Properti', status: 'Aktif' },
  { id: 'acc-mkt-mgr', label: 'Manager Marketing', email: 'manager@kiblatpro.id', phone: '6281200000007', password: 'KIBLAT-MGR-2026', role: 'manager_marketing', subRole: 'Verifikasi SPR & Invoice', status: 'Aktif' },
  { id: 'acc-site-mgr', label: 'Site Manager', email: 'sitemanager@kiblatpro.id', phone: '6281200000008', password: 'KIBLAT-SITE-2026', role: 'site_manager', subRole: 'Kontrol Fisik & Vendor', status: 'Aktif' },
  { id: 'acc-owner', label: 'Owner / Direktur', email: 'owner@kiblatpro.id', phone: '6281200000009', password: 'KIBLAT-OWNER-2026', role: 'owner', subRole: 'Read-Only Executive', status: 'Aktif' },
  { id: 'acc-user', label: 'User Umum / Konsumen', email: 'user@kiblatpro.id', phone: '6281200000010', password: '', role: 'user_umum', subRole: 'Calon Lead / Konsumen', status: 'Aktif' }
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
  { id: 'acc-power-admin', label: 'Power Admin', email: 'poweradmin@kiblatpro.id', phone: '6281200000001', role: 'power_admin', subRole: 'Full System Control', status: 'Aktif' },
  { id: 'acc-admin-umum', label: 'Admin Umum', email: 'adminumum@kiblatpro.id', phone: '6281200000002', role: 'admin_umum', subRole: 'Proyek, Penjualan & Logistik', status: 'Aktif' },
  { id: 'acc-finance', label: 'Admin Keuangan', email: 'keuangan@kiblatpro.id', phone: '6281200000003', role: 'admin_keuangan', subRole: 'Finance & Kas Developer', status: 'Aktif' },
  { id: 'acc-mkt-int', label: 'Marketing Internal', email: 'mkt.internal@kiblatpro.id', phone: '6281200000004', role: 'marketing', subRole: 'Internal', status: 'Aktif' },
  { id: 'acc-mkt-ext', label: 'Marketing External', email: 'mkt.external@kiblatpro.id', phone: '6281200000005', role: 'marketing', subRole: 'External / Freelance', status: 'Aktif' },
  { id: 'acc-mkt-agn', label: 'Agency Properti', email: 'agency@kiblatpro.id', phone: '6281200000006', role: 'marketing', subRole: 'Agency Properti', status: 'Aktif' },
  { id: 'acc-mkt-mgr', label: 'Manager Marketing', email: 'manager@kiblatpro.id', phone: '6281200000007', role: 'manager_marketing', subRole: 'Verifikasi SPR & Invoice', status: 'Aktif' },
  { id: 'acc-site-mgr', label: 'Site Manager', email: 'sitemanager@kiblatpro.id', phone: '6281200000008', role: 'site_manager', subRole: 'Kontrol Fisik & Vendor', status: 'Aktif' },
  { id: 'acc-owner', label: 'Owner / Direktur', email: 'owner@kiblatpro.id', phone: '6281200000009', role: 'owner', subRole: 'Read-Only Executive', status: 'Aktif' },
  { id: 'acc-user', label: 'User Umum / Konsumen', email: 'user@kiblatpro.id', phone: '6281200000010', role: 'user_umum', subRole: 'Calon Lead / Konsumen', status: 'Aktif' }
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
  const [selectedRoleAccount, setSelectedRoleAccount] = useState(null);
  const [loginPasswordInput, setLoginPasswordInput] = useState('');
  const [masterPasscode, setMasterPasscode] = useState(() => loadLocal('masterPasscode', 'KIBLAT-MASTER-99'));
  const [catalog, setCatalog] = useState(() => loadLocal('catalog', INITIAL_CATALOG));
  const [units, setUnits] = useState(() => loadLocal('units', INITIAL_UNITS));
  const [users, setUsers] = useState(() => loadLocal('users', INITIAL_USERS));
  const [socialLinks, setSocialLinks] = useState(() => loadLocal('socialLinks', { fbLabel: '@agro kiara house', fbUrl: 'https://facebook.com', igLabel: '@tukan9cathil', igUrl: 'https://instagram.com/tukan9cathil', threadsLabel: '@tukan9cathil', threadsUrl: 'https://threads.net/@tukan9cathil' }));
  const [simCatalogId, setSimCatalogId] = useState(INITIAL_CATALOG[0].id);
  const [simMethod, setSimMethod] = useState('KPR');
  const [printDoc, setPrintDoc] = useState(null);
  const [toast, setToast] = useState(null);

  // Menyimpan data input otomatis ke memori lokal browser (Android, Laptop, atau PC)
  useEffect(() => {
    try {
      localStorage.setItem('kiblat_dp_catalog', JSON.stringify(catalog));
      localStorage.setItem('kiblat_dp_units', JSON.stringify(units));
      localStorage.setItem('kiblat_dp_users', JSON.stringify(users));
      localStorage.setItem('kiblat_dp_socialLinks', JSON.stringify(socialLinks));
      localStorage.setItem('kiblat_dp_masterPasscode', JSON.stringify(masterPasscode));
    } catch {
      // Abaikan jika kapasitas penyimpanan lokal browser penuh
    }
  }, [catalog, units, users, socialLinks, masterPasscode]);
    if (pageHistory.length > 1) {
      const copy = [...pageHistory]; copy.pop();
      setPageHistory(copy); setActiveTab(copy[copy.length - 1]);
    } else setActiveTab('home');
  };

  const handlePrintNow = (docTitle = 'Dokumen_KIBLAT') => {
    try { window.print(); } catch {}
    const area = document.getElementById('printable-area');
    if (area && window.self !== window.top) {
      const blob = new Blob([`<html><body style="font-family:sans-serif;padding:20px">${area.innerHTML}<script>window.onload=()=>window.print()</script></body></html>`], { type: 'text/html' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${docTitle.replace(/[^a-z0-9]+/gi, '_')}.html`;
      a.click();
      showToast('Dokumen siap dicetak & file cetak diunduh.');
    }
  };

  const simulationResult = useMemo(() => {
    const selectedCat = catalog.find(c => c.id === simCatalogId) || catalog[0];
    const basePrice = simMethod === 'Cash Tempo' ? selectedCat.priceCashTempo : simMethod === 'InHouse' ? selectedCat.priceInHouse : selectedCat.priceKPR;
    const netPrice = Math.max(0, basePrice - (selectedCat.discount || 0));
    const dpTotal = netPrice * 0.1;
    const loanPrincipal = Math.max(0, netPrice - dpTotal);
    const tenorMonths = simMethod === 'KPR' ? 180 : simMethod === 'Cash Tempo' ? 12 : 36;
    const monthlyInstallment = loanPrincipal / tenorMonths;
    return { selectedCat, basePrice, discount: selectedCat.discount || 0, netPrice, dpTotal, loanPrincipal, monthlyInstallment, tenorMonths };
  }, [catalog, simCatalogId, simMethod]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {toast && <div className="fixed bottom-4 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg">{toast}</div>}
      <header className="sticky top-0 z-40 bg-white border-b px-4 h-16 flex items-center justify-between max-w-7xl mx-auto">
        <div onClick={() => navigateTo('home')} className="font-black text-lg cursor-pointer">KIBLAT <span className="text-emerald-600">DigiPropherty</span></div>
        <div className="flex items-center gap-2">
          {['home', 'catalog', 'siteplan', 'simulation', 'dashboard'].map(id => (
            <button key={id} onClick={() => navigateTo(id)} className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize ${activeTab === id ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600'}`}>{id}</button>
          ))}
          {currentUser ? (
            <button onClick={() => { setCurrentUser(null); navigateTo('home'); }} className="bg-rose-50 text-rose-600 px-3 py-1.5 rounded-xl text-xs font-bold">Keluar</button>
          ) : (
            <button onClick={() => setShowAuthModal(true)} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold">Login</button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        {activeTab !== 'home' && (
          <div className="flex justify-between items-center bg-white p-3.5 rounded-2xl border">
            <button onClick={handleGoBack} className="px-3 py-1.5 bg-slate-100 rounded-xl text-xs font-bold flex items-center gap-1"><ArrowLeft className="w-4 h-4" /> Back</button>
            <button onClick={() => navigateTo('home')} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold flex items-center gap-1"><Home className="w-4 h-4" /> Back to Home</button>
          </div>
        )}

        {activeTab === 'home' && (
          <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-4">
            <h1 className="text-3xl font-extrabold">KIBLAT DigiPropherty Management System</h1>
            <p className="text-slate-300 text-sm">Mode Standalone Lokal (LocalStorage) & Cloud Ready • 7 Hak Akses Role & CRM Terintegrasi.</p>
            <div className="flex flex-wrap gap-2">
              <a href={socialLinks.fbUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-blue-600 rounded-xl text-xs font-bold">FB: {socialLinks.fbLabel}</a>
              <a href={socialLinks.igUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-pink-600 rounded-xl text-xs font-bold">IG: {socialLinks.igLabel}</a>
              <a href={socialLinks.threadsUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-slate-700 rounded-xl text-xs font-bold">Threads: {socialLinks.threadsLabel}</a>
            </div>
          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="grid md:grid-cols-3 gap-6">
            {catalog.map((item, idx) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border space-y-3">
                <HouseCardVisual item={item} typeIndex={idx} />
                <h3 className="font-bold text-base">{item.name}</h3>
                <p className="text-xs font-bold text-emerald-700">KPR: {formatRupiah(item.priceKPR)}</p>
                <button onClick={() => { setSimCatalogId(item.id); navigateTo('simulation'); }} className="w-full bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold">Simulasi & Pesan</button>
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
            <div className="bg-white p-6 rounded-2xl border space-y-4">
              <h3 className="font-bold">Dashboard {currentUser.label} ({currentUser.subRole})</h3>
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
            </div>
          )
        )}
      </main>

      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold">Portal Akses Role &amp; Password</h3>
              <button onClick={() => { setShowAuthModal(false); setSelectedRoleAccount(null); setLoginPasswordInput(''); }}><X className="w-5 h-5" /></button>
            </div>
            {selectedRoleAccount ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const entered = loginPasswordInput.trim();
                  if (entered === selectedRoleAccount.password || entered === masterPasscode) {
                    setCurrentUser(selectedRoleAccount);
                    setShowAuthModal(false);
                    setSelectedRoleAccount(null);
                    setLoginPasswordInput('');
                    navigateTo('dashboard');
                    showToast(`Masuk sebagai ${selectedRoleAccount.label}`);
                  } else {
                    showToast('Password atau Password Master salah!');
                  }
                }}
                className="space-y-3"
              >
                <div className="p-3 rounded-xl bg-slate-50 border text-xs">
                  <strong className="block text-slate-900">{selectedRoleAccount.label}</strong>
                  <span className="text-slate-500">{selectedRoleAccount.subRole}</span>
                </div>
                <input
                  type="password"
                  required
                  autoFocus
                  value={loginPasswordInput}
                  onChange={(e) => setLoginPasswordInput(e.target.value)}
                  placeholder="Masukkan Password Role atau Password Master"
                  className="w-full px-3 py-2.5 rounded-xl border text-xs"
                />
                <p className="text-[11px] text-slate-500">Default Power Admin: <b>KIBLAT-ADMIN-2026</b> • Master Key: <b>{masterPasscode}</b></p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => { setSelectedRoleAccount(null); setLoginPasswordInput(''); }} className="px-3 py-2 rounded-xl bg-slate-100 text-xs font-bold">Kembali</button>
                  <button type="submit" className="flex-1 bg-emerald-600 text-white py-2 rounded-xl text-xs font-bold">Verifikasi &amp; Masuk</button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {users.map(u => (
                  <button
                    key={u.id}
                    onClick={() => {
                      if (u.role === 'user_umum') {
                        setCurrentUser(u);
                        setShowAuthModal(false);
                        navigateTo('catalog');
                      } else {
                        setSelectedRoleAccount(u);
                        setLoginPasswordInput('');
                      }
                    }}
                    className="text-left p-3 rounded-xl border hover:bg-emerald-50 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="block">{u.label}</strong>
                      {u.role !== 'user_umum' && <Lock className="w-3 h-3 text-slate-400" />}
                    </div>
                    <span className="text-[10px] text-slate-500">{u.subRole}</span>
                  </button>
                ))}
              </div>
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
