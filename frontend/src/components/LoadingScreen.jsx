import { useEffect, useState } from 'react';
import PlantCharacter from './PlantCharacter';
import '../pages/landing.css';
import './loading.css';

export default function LoadingScreen({ message = 'Loading' }) {
  const [seconds, setSeconds] = useState(0);

  // After a few seconds, explain why it is slow (the free server wakes up from sleep)
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="landing ld-screen" role="status" aria-live="polite">
      <div className="ld-stage">
        <span className="ld-drop d1" />
        <span className="ld-drop d2" />
        <span className="ld-drop d3" />
        <div className="ld-glow" />
        <div className="ld-plant">
          <PlantCharacter state="thriving" size={150} />
        </div>
      </div>

      <p className="ld-title">
        {message}
        <span className="ld-dots"><i /><i /><i /></span>
      </p>
      <div className="ld-bar"><span /></div>
      <p className="ld-hint">
        {seconds >= 6 ? 'The server sleeps when idle, so the first load can take up to a minute.' : '\u00A0'}
      </p>
    </div>
  );
}