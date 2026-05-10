import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('talep-guc')
  const [installedPower, setInstalledPower] = useState(10000)
  const [results, setResults] = useState({
    installed_power: 0,
    demand_power: 0,
    reduction_factor: 0
  })

  // Gerilim Düşümü State
  const [vdParams, setVdParams] = useState({
    L: 30,
    P: 5,
    q: 2.5,
    phase: 'monofaze'
  })
  const [vdResults, setVdResults] = useState({
    e_yuzde: 0,
    status: 'Uygun'
  })

  const calculateDemand = () => {
    const p = Number(installedPower) || 0
    let demand = 0
    if (p <= 8000) {
      demand = p * 0.6
    } else {
      demand = (8000 * 0.6) + ((p - 8000) * 0.4)
    }

    setResults({
      installed_power: p,
      demand_power: demand.toFixed(2),
      reduction_factor: p > 0 ? (demand / p).toFixed(3) : "0.000"
    })
  }

  const calculateVoltageDrop = () => {
    const { L, P, q, phase } = vdParams
    const constant = phase === 'monofaze' ? 0.074 : 0.0124
    const e = constant * (Number(L) * Number(P)) / Number(q)
    
    let limit = phase === 'monofaze' ? 1.5 : 3.0
    
    setVdResults({
      e_yuzde: e.toFixed(4),
      status: e <= limit ? 'Uygun' : 'Uygun Değil'
    })
  }

  useEffect(() => {
    calculateDemand()
  }, [installedPower])

  useEffect(() => {
    calculateVoltageDrop()
  }, [vdParams])

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">⚡</div>
          <span>Aydınlatma Proje</span>
        </div>
        <nav className="nav-menu">
          <button 
            className={`nav-item ${activeTab === 'talep-guc' ? 'active' : ''}`}
            onClick={() => setActiveTab('talep-guc')}
          >
            Talep Güç Hesabı
          </button>
          <button 
            className={`nav-item ${activeTab === 'gerilim-dusumu' ? 'active' : ''}`}
            onClick={() => setActiveTab('gerilim-dusumu')}
          >
            Gerilim Düşümü
          </button>
        </nav>
        <div className="sidebar-footer">
          v1.0.0 | Premium Edition
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-bar">
          <div className="page-title">
            <h2>{activeTab === 'talep-guc' ? 'Talep Güç Analizi' : activeTab === 'gerilim-dusumu' ? 'Gerilim Düşümü Analizi' : 'Hesaplama Paneli'}</h2>
            <p>Elektrik Proje Tasarım Yardımcısı</p>
          </div>
          <div className="user-profile">
            <div className="avatar">AD</div>
          </div>
        </header>

        <div className="dashboard-content">
          {activeTab === 'talep-guc' ? (
            <>
              {/* Talep Güç İçeriği */}
              <div className="stats-grid">
                <div className="stat-card">
                  <span className="stat-label">Toplam Kurulu Güç</span>
                  <span className="stat-value">{results.installed_power} W</span>
                </div>
                <div className="stat-card highlight">
                  <span className="stat-label">Hesaplanan Talep Güç</span>
                  <span className="stat-value">{results.demand_power} W</span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Eş Zamanlılık Oranı</span>
                  <span className="stat-value">{results.reduction_factor}</span>
                </div>
              </div>

              <div className="editor-grid">
                <div className="glass-card editor-card">
                  <h3>Parametre Girişi</h3>
                  <div className="input-field">
                    <label>Kurulu Güç (P) - Watt</label>
                    <input 
                      type="number" 
                      value={installedPower} 
                      onChange={(e) => setInstalledPower(e.target.value)}
                      placeholder="Güç değerini girin..."
                    />
                  </div>
                  <div className="formula-preview">
                    <h4>Kullanılan Regülasyonlar</h4>
                    <div className="formula-item">
                      <span>0 - 8.000 W</span>
                      <code>x 0.60</code>
                    </div>
                    <div className="formula-item">
                      <span>&gt; 8.000 W</span>
                      <code>x 0.40</code>
                    </div>
                  </div>
                </div>

                <div className="glass-card visualizer-card">
                  <h3>Veri Görselleştirme</h3>
                  <div className="progress-container">
                    <div className="progress-label">
                      <span>Yük Dağılımı</span>
                      <span>{((results.demand_power / (results.installed_power || 1)) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${(results.demand_power / (results.installed_power || 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="action-buttons">
                    <button className="btn btn-primary">SQL Veritabanına Kaydet</button>
                    <button className="btn btn-secondary">Excel Raporu Oluştur</button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Gerilim Düşümü İçeriği */}
              <div className="stats-grid">
                <div className="stat-card highlight">
                  <span className="stat-label">Hesaplanan %e</span>
                  <span className="stat-value" style={{ color: vdResults.status === 'Uygun' ? 'var(--success)' : 'var(--error)' }}>
                    % {vdResults.e_yuzde}
                  </span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Durum</span>
                  <span className={`stat-value ${vdResults.status === 'Uygun' ? 'status-success' : 'status-error'}`} style={{ fontSize: '1.2rem', padding: '0.5rem', borderRadius: '8px', textAlign: 'center' }}>
                    {vdResults.status}
                  </span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Katsayı (k)</span>
                  <span className="stat-value">{vdParams.phase === 'monofaze' ? '0.074' : '0.0124'}</span>
                </div>
              </div>

              <div className="editor-grid">
                <div className="glass-card editor-card">
                  <h3>Devre Parametreleri</h3>
                  
                  <div className="input-field" style={{ marginBottom: '1rem' }}>
                    <label>Faz Tipi</label>
                    <select 
                      value={vdParams.phase} 
                      onChange={(e) => setVdParams({...vdParams, phase: e.target.value})}
                      style={{ width: '100%', padding: '1rem', borderRadius: '1rem', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border)' }}
                    >
                      <option value="monofaze">Tek Faz (220V)</option>
                      <option value="trifaze">Üç Faz (380V)</option>
                    </select>
                  </div>

                  <div className="input-field">
                    <label>Hat Uzunluğu (L) - Metre</label>
                    <input 
                      type="number" 
                      value={vdParams.L} 
                      onChange={(e) => setVdParams({...vdParams, L: e.target.value})}
                    />
                  </div>

                  <div className="input-field">
                    <label>Güç (P) - kW</label>
                    <input 
                      type="number" 
                      value={vdParams.P} 
                      onChange={(e) => setVdParams({...vdParams, P: e.target.value})}
                    />
                  </div>

                  <div className="input-field">
                    <label>Kablo Kesiti (q) - mm²</label>
                    <select 
                      value={vdParams.q} 
                      onChange={(e) => setVdParams({...vdParams, q: e.target.value})}
                      style={{ width: '100%', padding: '1rem', borderRadius: '1rem', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border)' }}
                    >
                      <option value="1.5">1.5 mm²</option>
                      <option value="2.5">2.5 mm²</option>
                      <option value="4">4 mm²</option>
                      <option value="6">6 mm²</option>
                      <option value="10">10 mm²</option>
                      <option value="16">16 mm²</option>
                      <option value="25">25 mm²</option>
                      <option value="35">35 mm²</option>
                    </select>
                  </div>
                </div>

                <div className="glass-card visualizer-card">
                  <h3>Regülasyon Kontrolü</h3>
                  <div className="formula-preview">
                    <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Sınır Değerler:</p>
                    <div className="formula-item">
                      <span>Aydınlatma / Priz</span>
                      <code>% 1.5</code>
                    </div>
                    <div className="formula-item">
                      <span>Ana Besleme Hattı</span>
                      <code>% 3.0</code>
                    </div>
                  </div>
                  
                  <div className="action-buttons" style={{ marginTop: '2rem' }}>
                    <button className="btn btn-primary">SQL'e Kaydet</button>
                    <button className="btn btn-secondary">PDF Rapor Al</button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
