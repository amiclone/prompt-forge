import React from 'react';
import PromptGenerator from './components/PromptGenerator';
import { Bot, Sparkles } from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      <header style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '3rem',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'rgba(139, 92, 246, 0.2)',
          padding: '1rem',
          borderRadius: '50%',
          marginBottom: '1rem',
          boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)'
        }}>
          <Bot size={48} color="#c084fc" />
        </div>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: '800',
          margin: '0',
          background: 'linear-gradient(to right, #c084fc, #60a5fa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-1px'
        }}>
          Prompt Forge
        </h1>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '1.2rem',
          maxWidth: '500px',
          marginTop: '0.5rem'
        }}>
          Transform simple ideas into detailed, production-ready prompts for AI art and text generation.
        </p>
      </header>

      <main>
        <PromptGenerator />
      </main>

      <footer style={{
        marginTop: '4rem',
        color: 'rgba(255,255,255,0.3)',
        fontSize: '0.9rem'
      }}>
        © 2025 Prompt Forge AI. Crafted with stardust.
      </footer>
    </div>
  );
}

export default App;
