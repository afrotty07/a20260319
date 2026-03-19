import React, { useState } from 'react';
import { Map as MapIcon, ShieldCheck, Compass, Heart, Settings, Menu, X, Lock, Unlock, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Map from './components/Map';
import AuthOverlay from './components/AuthOverlay';

const SAMPLE_MARKERS = [
  { id: 1, name: '有名な神社', type: 'public', coords: [139.75, 35.68] },
  { id: 2, name: '秘密のカフェ (地元民推奨)', type: 'deep', coords: [139.77, 35.69] },
  { id: 3, name: '穴場の展望スポット', type: 'deep', coords: [139.76, 35.67] },
];

const IMPACT_PROJECTS = [
  { id: 1, name: 'わいたら公園の改修', cost: '¥1,200,000', funded: '85%', status: '進行中', icon: '🌳' },
  { id: 2, name: '街灯の設置プロジェクト', cost: '¥450,000', funded: '100%', status: '完了', icon: '💡' },
];

function App() {
  const [userRole, setUserRole] = useState(null); // null means not authenticated
  const [isDeepMode, setIsDeepMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showPurchaseOverlay, setShowPurchaseOverlay] = useState(false);
  const [activeMarker, setActiveMarker] = useState(null);

  const handleAuth = (role) => {
    setUserRole(role);
    if (role === 'local') setIsDeepMode(true);
  };

  const handleMarkerClick = (marker) => {
    if (marker.type === 'deep' && !isDeepMode && userRole !== 'local') {
      setShowPurchaseOverlay(true);
    } else {
      setActiveMarker(marker);
    }
  };

  return (
    <div className={`app-container ${isDeepMode ? 'deep-mode' : ''}`}>
      <AnimatePresence>
        {!userRole && <AuthOverlay onAuth={handleAuth} />}
      </AnimatePresence>
      {/* Navbar */}
      <nav className="glass navbar">
        <div className="logo">
          <MapIcon className="icon-blue" />
          <span>Jimoto<span>Connect</span></span>
        </div>
        
        <div className="nav-actions">
          <button 
            className={`btn ${isDeepMode ? 'btn-deep' : 'btn-primary'}`}
            onClick={() => setIsDeepMode(!isDeepMode)}
          >
            <Compass size={18} />
            {isDeepMode ? 'ディープビュー' : 'パブリックビュー'}
          </button>
          
          <div className="user-profile" onClick={() => setIsSidebarOpen(true)}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
          </div>
        </div>
      </nav>

      <main className="main-content">
        <Map isDeepMode={isDeepMode} markers={SAMPLE_MARKERS} />
        
        {/* Custom Overlay Markers (simplified representation) */}
        <div className="custom-markers-overlay">
          {SAMPLE_MARKERS.map(marker => {
            const isLocked = marker.type === 'deep' && !isDeepMode && userRole !== 'local';
            return (
              <div 
                key={marker.id}
                className={`marker-dot ${marker.type}-dot ${isLocked ? 'locked' : ''} ${activeMarker?.id === marker.id ? 'active' : ''}`}
                style={{ 
                  top: `${(35.70 - marker.coords[1]) * 1000}%`,
                  left: `${(marker.coords[0] - 139.74) * 500}%` 
                }}
                onClick={() => handleMarkerClick(marker)}
              >
                {isLocked ? <Lock size={12} /> : <div className="dot" />}
                
                {activeMarker?.id === marker.id && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="marker-popup glass"
                  >
                    <h4>{marker.name}</h4>
                    <p className="small">現在地から 1.2km • 営業中</p>
                    <button className="btn btn-primary btn-sm">ナビ開始</button>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Floating Action Button for Local Contribution */}
        <button className="fab btn-deep" onClick={() => userRole === 'local' ? alert('地元の情報を共有しますか？') : setShowPurchaseOverlay(true)}>
          <Heart fill="#0f172a" size={24} />
        </button>

        {/* Purchase Overlay */}
        <AnimatePresence>
          {showPurchaseOverlay && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="purchase-overlay"
            >
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="purchase-card glass"
              >
                <div className="card-header">
                  <Unlock size={32} className="icon-gold" />
                  <h3>ディープ体験をアンロック</h3>
                </div>
                <p><strong>ディープパス</strong>を購入して、穴場スポットの閲覧、ローカルルール（お作法）の確認、そして地域への直接的な貢献を始めましょう。</p>
                <div className="pricing">
                  <div className="price-item active">
                    <span>1日パス</span>
                    <span>¥500</span>
                  </div>
                  <div className="price-item">
                    <span>3日パス</span>
                    <span>¥1,200</span>
                  </div>
                </div>
                <div className="donation-info text-secondary">
                  <Heart size={14} /> 収益の80%が地域の整備プロジェクトに充てられます。
                </div>
                <button className="btn btn-deep btn-full" onClick={() => { setIsDeepMode(true); setShowPurchaseOverlay(false); }}>
                  <CreditCard size={18} /> ディープパスを購入する
                </button>
                <button className="btn-text" onClick={() => setShowPurchaseOverlay(false)}>キャンセル</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Sidebar / Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="sidebar glass"
          >
            <div className="sidebar-header">
              <h2>ユーザーダッシュボード</h2>
              <button onClick={() => setIsSidebarOpen(false)}><X /></button>
            </div>
            
            <div className="role-selector">
              <p>現在の属性: <strong>{userRole === 'local' ? '地元民 (eKYC済み)' : '観光客'}</strong></p>
              <div className="role-buttons">
                <button onClick={() => setUserRole('tourist')} className={userRole === 'tourist' ? 'active' : ''}>観光客</button>
                <button onClick={() => setUserRole('local')} className={userRole === 'local' ? 'active' : ''}>地元民</button>
              </div>
            </div>

            <div className="stats-card glass">
              <h3>コミュニティへの貢献</h3>
              <div className="stat">
                <span>合計寄付額:</span>
                <strong>¥2,500</strong>
              </div>
              <p className="text-secondary small">あなたの寄付は地域のインフラ整備に直接活用されています。</p>
            </div>

            <div className="projects-list">
              <h3>あなたが支援したプロジェクト</h3>
              {IMPACT_PROJECTS.map(project => (
                <div key={project.id} className="project-item glass">
                  <div className="project-icon">{project.icon}</div>
                  <div className="project-info">
                    <strong>{project.name}</strong>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: project.funded }}></div>
                    </div>
                    <span className="small">{project.funded} の資金調達完了 • {project.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .app-container {
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 1.5rem;
          margin: 1rem;
          border-radius: 1rem;
          z-index: 100;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 800;
          font-size: 1.25rem;
        }
        .logo span span { color: var(--accent-blue); }
        .nav-actions { display: flex; align-items: center; gap: 1rem; }
        .user-profile img {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid var(--accent-blue);
          cursor: pointer;
        }
        .main-content {
          flex: 1;
          position: relative;
        }
        .map-viewport {
          position: absolute;
          inset: 0;
          background: #e2e8f0;
        }
        .map-mock {
          width: 100%;
          height: 100%;
          position: relative;
          background-image: radial-gradient(#cbd5e1 2px, transparent 2px);
          background-size: 40px 40px;
        }
        .marker {
          position: absolute;
          width: 24px;
          height: 24px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .marker-label {
          position: absolute;
          top: -30px;
          left: 50%;
          transform: translateX(-50%) rotate(45deg);
          background: white;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 12px;
          white-space: nowrap;
          box-shadow: var(--shadow-sm);
        }
        .public-marker { background: var(--accent-blue); }
        .deep-marker { background: var(--accent-gold); }
        .deep-marker.locked { 
          filter: blur(2px) grayscale(1);
          opacity: 0.6;
          transform: rotate(-45deg) scale(0.8);
        }
        .fab {
          position: absolute;
          bottom: 2rem;
          right: 2rem;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-lg);
          border: none;
          cursor: pointer;
        }
        .sidebar {
          position: fixed;
          top: 1rem;
          right: 1rem;
          bottom: 1rem;
          width: 320px;
          z-index: 200;
          border-radius: 1.5rem;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .role-buttons {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }
        .role-buttons button {
          flex: 1;
          padding: 0.5rem;
          border: 1px solid #cbd5e1;
          border-radius: 0.5rem;
          background: transparent;
          cursor: pointer;
        }
        .role-buttons button.active {
          background: var(--accent-blue);
          color: white;
          border-color: var(--accent-blue);
        }
        .stats-card {
          padding: 1rem;
          border-radius: 1rem;
        }
        .stat strong { color: var(--accent-blue); font-size: 1.1rem; }
        .small { font-size: 0.75rem; }
        .projects-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .project-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          border-radius: 0.75rem;
        }
        .project-icon { font-size: 1.5rem; }
        .project-info { flex: 1; display: flex; flex-direction: column; gap: 0.25rem; }
        .progress-bar {
          height: 4px;
          background: #e2e8f0;
          border-radius: 2px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: var(--accent-blue);
        }
        .deep-mode .progress-fill { background: var(--accent-gold); }

        /* Deep Mode Transitions */
        .deep-mode .map-viewport { background: #1e293b; color: white; }
        .deep-mode .navbar { border-color: var(--accent-gold); }
        .deep-mode .icon-blue { color: var(--accent-gold); }

        /* Purchase Overlay */
        .purchase-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(4px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }
        .purchase-card {
          width: 100%;
          max-width: 400px;
          padding: 2rem;
          border-radius: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: center;
        }
        .card-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }
        .pricing {
          display: flex;
          gap: 1rem;
        }
        .price-item {
          flex: 1;
          padding: 1rem;
          border-radius: 0.75rem;
          border: 1px solid #cbd5e1;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          cursor: pointer;
        }
        .price-item.active {
          border-color: var(--accent-gold);
          background: rgba(251, 191, 36, 0.05);
        }
        .donation-info {
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.25rem;
        }
        .btn-full { width: 100%; justify-content: center; }
        .btn-text { background: none; border: none; cursor: pointer; color: var(--secondary-text); }
        .icon-gold { color: var(--accent-gold); }
        
        /* Marker Overlay Styles */
        .custom-markers-overlay {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .marker-dot {
          position: absolute;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          pointer-events: auto;
          transition: all 0.3s ease;
        }
        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: white;
          border: 2px solid currentColor;
        }
        .public-dot { color: var(--accent-blue); }
        .deep-dot { color: var(--accent-gold); }
        .marker-dot.active { transform: scale(1.2); z-index: 50; }
        .marker-popup {
          position: absolute;
          bottom: 120%;
          left: 50%;
          transform: translateX(-50%);
          padding: 1rem;
          border-radius: 1rem;
          min-width: 150px;
          text-align: left;
          z-index: 60;
        }
        .btn-sm { padding: 0.4rem 0.8rem; font-size: 0.8rem; margin-top: 0.5rem; }
      `}} />
    </div>
  );
}

export default App;
