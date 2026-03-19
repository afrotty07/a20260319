import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Smartphone, Fingerprint, CheckCircle } from 'lucide-react';

const AuthOverlay = ({ onAuth }) => {
  const [step, setStep] = useState('choice'); // 'choice', 'ekyc', 'sms', 'success'
  const [role, setRole] = useState(null);

  const handleAuth = (type) => {
    setRole(type === 'local' ? 'local' : 'tourist');
    setStep(type);
    
    // Simulate auth process
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onAuth(type === 'local' ? 'local' : 'tourist');
      }, 1500);
    }, 2000);
  };

  return (
    <div className="auth-overlay-container">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="auth-card glass"
      >
        <AnimatePresence mode="wait">
          {step === 'choice' && (
            <motion.div 
              key="choice"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="auth-step"
            >
              <h2>JimotoConnect へようこそ</h2>
              <p>あなたの属性を選択して、探索を始めましょう。</p>
              <div className="auth-options">
                <button className="btn-auth local" onClick={() => handleAuth('local')}>
                  <Fingerprint size={32} />
                  <div>
                    <strong>地元住民の方</strong>
                    <span>eKYC本人確認（マイナンバー/免許証）</span>
                  </div>
                </button>
                <button className="btn-auth tourist" onClick={() => handleAuth('tourist')}>
                  <Smartphone size={32} />
                  <div>
                    <strong>観光客の方</strong>
                    <span>SMS認証 / SNSログイン</span>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {(step === 'ekyc' || step === 'sms') && (
            <motion.div 
              key="verifying"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="auth-step verifying"
            >
              <div className="spinner"></div>
              <h3>{step === 'ekyc' ? 'eKYCで本人確認中...' : 'SMS認証コードを送信中...'}</h3>
              <p>安全な接続を確立しています。少々お待ちください。</p>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div 
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="auth-step success"
            >
              <CheckCircle size={64} className="icon-success" />
              <h3>認証が完了しました！</h3>
              <p>パーソナライズされたマップへリダイレクトします...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        .auth-overlay-container {
          position: fixed;
          inset: 0;
          background: var(--primary-bg);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }
        .auth-card {
          width: 100%;
          max-width: 480px;
          padding: 3rem;
          border-radius: 2rem;
          text-align: center;
        }
        .auth-step h2 { margin-bottom: 0.5rem; font-size: 1.75rem; }
        .auth-step p { color: var(--secondary-text); margin-bottom: 2.5rem; }
        .auth-options { display: flex; flex-direction: column; gap: 1rem; }
        .btn-auth {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
          border-radius: 1rem;
          border: 2px solid #e2e8f0;
          background: white;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }
        .btn-auth:hover { border-color: var(--accent-blue); transform: translateY(-2px); box-shadow: var(--shadow-md); }
        .btn-auth strong { display: block; font-size: 1.1rem; }
        .btn-auth span { font-size: 0.9rem; color: var(--secondary-text); }
        .btn-auth.local:hover { border-color: var(--accent-gold); }
        
        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #e2e8f0;
          border-top: 4px solid var(--accent-blue);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 2rem;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .icon-success { color: #10b981; margin-bottom: 1.5rem; }
      `}} />
    </div>
  );
};

export default AuthOverlay;
