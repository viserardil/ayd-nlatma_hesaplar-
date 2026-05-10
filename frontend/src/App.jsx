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

  useEffect(() => {
    calculateDemand()
  }, [installedPower])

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
          <button 
            className={`nav-item ${activeTab === 'aydinlatma' ? 'active' : ''}`}
            onClick={() => setActiveTab('aydinlatma')}
          >
            Aydınlatma Verim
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
            <h2>{activeTab === 'talep-guc' ? 'Talep Güç Analizi' : 'Hesaplama Paneli'}</h2>
            <p>Elektrik Proje Tasarım Yardımcısı</p>
          </div>
          <div className="user-profile">
            <div className="avatar">AD</div>
          </div>
        </header>

        <div className="dashboard-content">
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
            {/* Input Card */}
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

            {/* Visualizer Card */}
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
        </div>
      </main>
    </div>
  )
}

export default App
