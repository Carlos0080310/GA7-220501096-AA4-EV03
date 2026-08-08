// src/App.js
import React from 'react';
import Usuario from './components/Usuario';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>FIXHOME - Plataforma de Servicios Domésticos</h1>
      </header>
      <main>
        <Usuario />
      </main>
    </div>
  );
}

export default App;
