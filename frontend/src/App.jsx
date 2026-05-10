import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [projectType, setProjectType] = useState(null)
  const [activeTab, setActiveTab] = useState('akim-uygunluk')
  
  // Talep Güç State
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

  // Akım Hesabı State
  const [currentParams, setCurrentParams] = useState({
    P: 2300,
    V: 220,
    cosPhi: 0.8,
    q: 2.5,
    phase: 'monofaze'
  })
  const [currentResult, setCurrentResult] = useState({
    I: 0,
    i_max: 21,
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

  const calculateCurrent = () => {
    const { P, V, cosPhi, q, phase } = currentParams
    const capacities = {
      1: 12, 1.5: 16, 2.5: 21, 4: 27, 6: 35, 10: 48, 16: 65, 25: 88, 
      35: 110, 50: 140, 70: 175, 95: 215, 120: 255, 150: 295, 185: 340
    }
    
    let I = 0
    if (phase === 'monofaze') {
      I = Number(P) / (Number(V) * Number(cosPhi))
    } else {
      I = Number(P) / (3 * Number(V) * Number(cosPhi))
    }
    
    const i_max = capacities[q] || 0
    setCurrentResult({
      I: I.toFixed(2),
      i_max: i_max,
      status: I <= i_max ? 'Uygun' : 'Uygun Değil'
    })
  }

  useEffect(() => {
    if (projectType === 'villa') {
      if (activeTab === 'talep-guc') calculateDemand()
      if (activeTab === 'gerilim-dusumu') calculateVoltageDrop()
      if (activeTab === 'akim-uygunluk') calculateCurrent()
    }
  }, [installedPower, vdParams, currentParams, activeTab, projectType])

  if (!projectType) {
    return (
      <div className="selection-screen">
        <div className="selection-container">
          <div className="logo selection-logo">
            <h1>Lumina</h1>
            <p>Engineering System</p>
          </div>
          <h2 className="selection-title">Proje Tipi Seçin</h2>
          <div className="selection-grid">
            <div className="selection-card villa" onClick={() => setProjectType('villa')}>
              <div className="card-icon">🏡</div>
              <h3>Villa</h3>
              <p>Müstakil konut projeleri için özelleştirilmiş hesaplama modülü.</p>
              <button className="btn-select">Seç ve Başla</button>
            </div>
            <div className="selection-card disabled">
              <div className="card-icon">🏢</div>
              <h3>Apartman</h3>
              <p>Yakında eklenecek.</p>
            </div>
            <div className="selection-card disabled">
              <div className="card-icon">🏭</div>
              <h3>Sanayi</h3>
              <p>Yakında eklenecek.</p>
            </div>
          </div>
        </div>
        <footer className="app-footer selection-footer">
          <p>© 2024 LUMINA ENGINEERING</p>
          <div className="footer-links">
            <span>SARTLAR</span>
            <span>DESTEK</span>
          </div>
        </footer>
      </div>
    )
  }

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <h1>Lumina</h1>
          <p>Engineering System</p>
        </div>

        <button className="btn-back-nav" onClick={() => setProjectType(null)}>
          <span>←</span> Proje Değiştir
        </button>
        
        <nav className="nav-menu">
          <button 
            className={`nav-item ${activeTab === 'talep-guc' ? 'active' : ''}`}
            onClick={() => setActiveTab('talep-guc')}
          >
            <span style={{marginRight: '12px'}}>📊</span> Talep Güç
          </button>
          <button 
            className={`nav-item ${activeTab === 'gerilim-dusumu' ? 'active' : ''}`}
            onClick={() => setActiveTab('gerilim-dusumu')}
          >
            <span style={{marginRight: '12px'}}>⚡</span> Yüzde Gerilim Dönüşümü
          </button>
          <button 
            className={`nav-item ${activeTab === 'akim-uygunluk' ? 'active' : ''}`}
            onClick={() => setActiveTab('akim-uygunluk')}
          >
            <span style={{marginRight: '12px'}}>🚥</span> Akım Uygunluk
          </button>
          <button 
            className={`nav-item ${activeTab === 'kayitlar' ? 'active' : ''}`}
            onClick={() => setActiveTab('kayitlar')}
          >
            <span style={{marginRight: '12px'}}>📁</span> Kayıtlar
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile-small">
            <div className="avatar-small">AD</div>
            <div className="user-info-small">
              <h4>Arda Demir</h4>
              <p>Elektrik Mühendisi</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-bar">
          <h2>{activeTab === 'talep-guc' ? 'Talep Güç Analizi' : activeTab === 'gerilim-dusumu' ? 'Yüzde Gerilim Dönüşümü Analizi' : activeTab === 'akim-uygunluk' ? 'Akım Uygunluk Analizi' : 'Hesaplama Kayıtları'}</h2>
          <div className="top-bar-actions">
            <span>🔔</span>
            <span>⚙️</span>
            <div className="avatar-badge">AD</div>
          </div>
        </header>

        <div className="dashboard-content">
          {activeTab === 'kayitlar' ? (
            <div className="glass-card" style={{ width: '100%', minHeight: '400px' }}>
              <h3 className="section-title">Son Hesaplamalar</h3>
              <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>📂</span>
                <p>Henüz kayıtlı hesaplama bulunmuyor.</p>
                <p style={{ fontSize: '0.8rem', marginTop: '1rem' }}>Veritabanı entegrasyonu tamamlandığında burada listelenecektir.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Stats Section */}
              <div className="stats-row">
                {activeTab === 'akim-uygunluk' ? (
                  <>
                <div className="summary-card">
                  <h4>Hesaplanan Akım</h4>
                  <div className="summary-value">
                    <span className="value text-cyan">{currentResult.I}</span>
                    <span className="unit">Amper</span>
                  </div>
                </div>
                <div className="summary-card">
                  <h4>Durum Analizi</h4>
                  <div className="status-indicator">
                    <div className={`dot ${currentResult.status === 'Uygun' ? 'success' : 'error'}`}></div>
                    <span className={currentResult.status === 'Uygun' ? 'text-success' : 'text-error'}>
                      {currentResult.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="summary-card">
                  <h4>Maksimum Kapasite</h4>
                  <div className="summary-value">
                    <span className="value">{currentResult.i_max}</span>
                    <span className="unit">Amper</span>
                  </div>
                </div>
              </>
            ) : activeTab === 'gerilim-dusumu' ? (
              <>
                <div className="summary-card">
                  <h4>Hesaplanan %e</h4>
                  <div className="summary-value">
                    <span className="value text-cyan">%{vdResults.e_yuzde}</span>
                  </div>
                </div>
                <div className="summary-card">
                  <h4>Durum Analizi</h4>
                  <div className="status-indicator">
                    <div className={`dot ${vdResults.status === 'Uygun' ? 'success' : 'error'}`}></div>
                    <span className={vdResults.status === 'Uygun' ? 'text-success' : 'text-error'}>
                      {vdResults.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="summary-card">
                  <h4>Limit Değer</h4>
                  <div className="summary-value">
                    <span className="value">{vdParams.phase === 'monofaze' ? '1.5' : '3.0'}</span>
                    <span className="unit">%</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="summary-card">
                  <h4>Toplam Kurulu Güç</h4>
                  <div className="summary-value">
                    <span className="value text-cyan">{results.installed_power}</span>
                    <span className="unit">W</span>
                  </div>
                </div>
                <div className="summary-card">
                  <h4>Talep Güç</h4>
                  <div className="summary-value">
                    <span className="value">{results.demand_power}</span>
                    <span className="unit">W</span>
                  </div>
                </div>
                <div className="summary-card">
                  <h4>Eş Zamanlılık Oranı</h4>
                  <div className="summary-value">
                    <span className="value">{results.reduction_factor}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Main Calculation Grid */}
          <div className="main-grid">
            {/* Input Section */}
            <div className="input-section">
              <h3 className="section-title">Giriş Parametreleri</h3>
              
              {activeTab === 'akim-uygunluk' && (
                <>
                  <div className="form-group">
                    <label>Faz Tipi</label>
                    <div className="custom-input-wrapper">
                      <select 
                        value={currentParams.phase}
                        onChange={(e) => setCurrentParams({...currentParams, phase: e.target.value})}
                      >
                        <option value="monofaze">Tek Faz</option>
                        <option value="trifaze">Üç Faz</option>
                      </select>
                    </div>
                  </div>
                  <div className="input-row">
                    <div className="form-group">
                      <label>Güç (Watt)</label>
                      <div className="custom-input-wrapper">
                        <input 
                          type="number" 
                          value={currentParams.P}
                          onChange={(e) => setCurrentParams({...currentParams, P: e.target.value})}
                        />
                        <span className="input-unit">W</span>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Kesit (mm²)</label>
                      <div className="custom-input-wrapper">
                        <select 
                          value={currentParams.q}
                          onChange={(e) => setCurrentParams({...currentParams, q: Number(e.target.value)})}
                        >
                          {[1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185].map(v => (
                            <option key={v} value={v}>{v}</option>
                          ))}
                        </select>
                        <span className="input-unit">mm²</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'gerilim-dusumu' && (
                <>
                  <div className="form-group">
                    <label>Faz Tipi</label>
                    <div className="custom-input-wrapper">
                      <select 
                        value={vdParams.phase}
                        onChange={(e) => setVdParams({...vdParams, phase: e.target.value})}
                      >
                        <option value="monofaze">Tek Faz (220V)</option>
                        <option value="trifaze">Üç Faz (380V)</option>
                      </select>
                    </div>
                  </div>
                  <div className="input-row">
                    <div className="form-group">
                      <label>Hat Uzunluğu (L)</label>
                      <div className="custom-input-wrapper">
                        <input 
                          type="number" 
                          value={vdParams.L}
                          onChange={(e) => setVdParams({...vdParams, L: e.target.value})}
                        />
                        <span className="input-unit">m</span>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Güç (P)</label>
                      <div className="custom-input-wrapper">
                        <input 
                          type="number" 
                          value={vdParams.P}
                          onChange={(e) => setVdParams({...vdParams, P: e.target.value})}
                        />
                        <span className="input-unit">kW</span>
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Kablo Kesiti (q)</label>
                    <div className="custom-input-wrapper">
                      <select 
                        value={vdParams.q}
                        onChange={(e) => setVdParams({...vdParams, q: Number(e.target.value)})}
                      >
                         {[1.5, 2.5, 4, 6, 10, 16, 25, 35].map(v => (
                            <option key={v} value={v}>{v} mm²</option>
                          ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'talep-guc' && (
                <div className="form-group">
                  <label>Kurulu Güç (P)</label>
                  <div className="custom-input-wrapper">
                    <input 
                      type="number" 
                      value={installedPower}
                      onChange={(e) => setInstalledPower(e.target.value)}
                    />
                    <span className="input-unit">Watt</span>
                  </div>
                </div>
              )}

              <button className="btn-calculate">Hesapla</button>
            </div>

            {/* Reference Section */}
            <div className="reference-section">
              <h3 className="section-title">Kapasite Referansı</h3>
              <div className="reference-list">
                <div className="ref-item">
                  <span className="ref-label">1.5 mm²</span>
                  <span className="ref-value">16 A</span>
                </div>
                <div className="ref-item">
                  <span className="ref-label">2.5 mm²</span>
                  <span className="ref-value">21 A</span>
                </div>
                <div className="ref-item">
                  <span className="ref-label">4.0 mm²</span>
                  <span className="ref-value">27 A</span>
                </div>
                <div className="ref-item">
                  <span className="ref-label">6.0 mm²</span>
                  <span className="ref-value">35 A</span>
                </div>
              </div>
              <div className="ref-note">
                TS HD 60364-5-52 standartlarına uygun PVC yalıtımlı bakır iletken referans değerleridir.
              </div>
            </div>
            </div>
          </>
          )}

          {/* Footer Info */}
          <div className="dashboard-footer-actions">
            <div className="system-status">
              SON GÜNCELLEME: {new Date().toLocaleTimeString()} 
              <span style={{margin: '0 10px'}}>•</span>
              <span className="text-success">SİSTEM ÇEVRİMİÇİ</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
