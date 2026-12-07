'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';

const Confetti = dynamic(() => import('react-confetti'), { ssr: false });

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function UnderConstruction({ totalContents }) {
  const [windowDimension, setWindowDimension] = useState({ width: 1200, height: 800 });
  const isClient = useSyncExternalStore(subscribeToNothing, getClientSnapshot, getServerSnapshot);

  useEffect(() => {
    const updateDimension = () => {
      setWindowDimension({ width: window.innerWidth, height: window.innerHeight });
    };
    updateDimension();
    window.addEventListener('resize', updateDimension);
    return () => window.removeEventListener('resize', updateDimension);
  }, []);

  return (
    <main className="container">
      {isClient && (
        <Confetti
          width={windowDimension.width}
          height={windowDimension.height}
          recycle={false}
          numberOfPieces={300}
        />
      )}
      <div className="card">
        <div className="badge">🚧 Quebrado de Propósito</div>
        <p className="quote">
          &quot;Estamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem
          trabaha com tecnologiae precisa consumir conteúdo com valor concreto.&quot;
        </p>

        {totalContents !== null && (
          <div className="stats">
            <span className="stats-number">{totalContents.toLocaleString('pt-BR')}</span>
            <span className="stats-label">conteúdos publicados no TabNews</span>
          </div>
        )}

        <div className="action">
          <a
            href="https://www.tabnews.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="official-link"
          >
            Visitar o TabNews Oficial →
          </a>
        </div>
      </div>
    </main>
  );
}
