import { useEffect, useState } from 'react';
import { api } from '../api';
import PlantCharacter from '../components/PlantCharacter';
import Pair from './Pair';
import Dashboard from './Dashboard';
import './landing.css';
import './auth.css';
import ServerDown from '../components/ServerDown';
import LoadingScreen from '../components/LoadingScreen';

export default function Home({ onLogout }) {
  const [view, setView] = useState('loading'); // 'loading' | 'pair' | 'ready' | 'error'
  const [message, setMessage] = useState('');
  const [attempt, setAttempt] = useState(0); // bump this to run the check again

  useEffect(() => {
    let cancelled = false;

    api('/api/plant')
      .then(() => { if (!cancelled) setView('ready'); })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 404) setView('pair'); // logged in, but no plant yet
        else if (err.status === 401 || err.status === 403) onLogout(); // session is no longer valid
        else { setMessage(err.message); setView('error'); }
      });

    return () => { cancelled = true; };
  }, [attempt, onLogout]);

  function retry() {
    setView('loading');
    setAttempt((a) => a + 1);
  }

    if (view === 'pair') return <Pair onDone={() => setView('ready')} onLogout={onLogout} />;
  if (view === 'ready') return <Dashboard onLogout={onLogout} />;
  if (view === 'error') return <ServerDown message={message} onRetry={retry} />;

    return <LoadingScreen message="Looking for your plant" />;
}