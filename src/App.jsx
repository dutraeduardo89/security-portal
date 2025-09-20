import { useState } from 'react';
import { Shield, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import './App.css';

import Home from '@/pages/Home.jsx';
import Conscientizacao from '@/pages/Conscientizacao.jsx';
import CasosReais from '@/pages/CasosReais.jsx';
import Gerador from '@/pages/Gerador.jsx';

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const navegarPara = (secao) => {
    setActiveSection(secao)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-blue-400" />
              <h1 className="text-2xl font-bold text-white">SecurePass</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <button 
                onClick={() => navegarPara('home')}
                className={`text-sm font-medium transition-colors ${activeSection === 'home' ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`}
              >
                Início
              </button>
              <button 
                onClick={() => navegarPara('conscientizacao')}
                className={`text-sm font-medium transition-colors ${activeSection === 'conscientizacao' ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`}
              >
                Conscientização
              </button>
              <button 
                onClick={() => navegarPara('casos')}
                className={`text-sm font-medium transition-colors ${activeSection === 'casos' ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`}
              >
                Casos Reais
              </button>
              <button 
                onClick={() => navegarPara('gerador')}
                className={`text-sm font-medium transition-colors ${activeSection === 'gerador' ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`}
              >
                Gerador
              </button>
            </nav>
            <Button 
              onClick={() => navegarPara('gerador')}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Gerar Senha Forte
            </Button>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main>
        {activeSection === 'home' && <Home navegarPara={navegarPara} />}
        {activeSection === 'conscientizacao' && <Conscientizacao />}
        {activeSection === 'casos' && <CasosReais />}
        {activeSection === 'gerador' && <Gerador />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="h-6 w-6 text-blue-400" />
            <span className="text-white font-semibold">SecurePass</span>
          </div>
          <p className="text-gray-400 text-sm">
            Portal educativo sobre segurança da informação e boas práticas de senhas.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            © 2025 SecurePass. Desenvolvido para conscientização em cibersegurança.
          </p>
        </div>
      </footer>
    </div>
  )
}


export default App;

