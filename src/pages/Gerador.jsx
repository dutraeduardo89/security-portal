import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Lock, Shield, Eye, EyeOff, AlertTriangle } from 'lucide-react';

function Gerador() {
  const [senha, setSenha] = useState('');
  const [comprimento, setComprimento] = useState(16);
  const [incluirMaiusculas, setIncluirMaiusculas] = useState(true);
  const [incluirMinusculas, setIncluirMinusculas] = useState(true);
  const [incluirNumeros, setIncluirNumeros] = useState(true);
  const [incluirSimbolos, setIncluirSimbolos] = useState(true);
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const gerarSenha = () => {
    let caracteres = '';
    if (incluirMinusculas) caracteres += 'abcdefghijklmnopqrstuvwxyz';
    if (incluirMaiusculas) caracteres += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (incluirNumeros) caracteres += '0123456789';
    if (incluirSimbolos) caracteres += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (caracteres === '') {
      setSenha('Selecione pelo menos um tipo de caractere');
      return;
    }
    let novaSenha = '';
    for (let i = 0; i < comprimento; i++) {
      novaSenha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    setSenha(novaSenha);
    setCopiado(false);
  };

  const copiarSenha = async () => {
    if (senha && !senha.includes('Selecione')) {
      try {
        await navigator.clipboard.writeText(senha);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
      } catch (err) {
        console.error('Erro ao copiar senha:', err);
      }
    }
  };

  const calcularForcaSenha = (senha) => {
    if (!senha || senha.includes('Selecione')) return { pontos: 0, nivel: 'Muito Fraca', cor: 'red' };
    let pontos = 0;
    if (senha.length >= 8) pontos += 1;
    if (senha.length >= 12) pontos += 1;
    if (senha.length >= 16) pontos += 1;
    if (/[a-z]/.test(senha)) pontos += 1;
    if (/[A-Z]/.test(senha)) pontos += 1;
    if (/[0-9]/.test(senha)) pontos += 1;
    if (/[^A-Za-z0-9]/.test(senha)) pontos += 1;
    const caracteresUnicos = new Set(senha).size;
    if (caracteresUnicos >= senha.length * 0.7) pontos += 1;
    if (pontos <= 2) return { pontos, nivel: 'Muito Fraca', cor: 'red' };
    if (pontos <= 4) return { pontos, nivel: 'Fraca', cor: 'orange' };
    if (pontos <= 6) return { pontos, nivel: 'Média', cor: 'yellow' };
    if (pontos <= 7) return { pontos, nivel: 'Forte', cor: 'green' };
    return { pontos, nivel: 'Muito Forte', cor: 'emerald' };
  };

  const forcaSenha = calcularForcaSenha(senha);

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Gerador de Senhas Fortes
        </h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Painel de Configurações */}
          <Card className="bg-slate-800/80 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Lock className="mr-2 h-6 w-6 text-blue-400" />
                Configurações
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Comprimento */}
              <div>
                <label className="text-white font-medium mb-2 block">
                  Comprimento: {comprimento} caracteres
                </label>
                <input
                  type="range"
                  min="8"
                  max="50"
                  value={comprimento}
                  onChange={(e) => setComprimento(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>8</span>
                  <span>50</span>
                </div>
              </div>
              {/* Opções de Caracteres */}
              <div className="space-y-3">
                <h4 className="text-white font-medium">Incluir:</h4>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={incluirMaiusculas}
                    onChange={(e) => setIncluirMaiusculas(e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-300">Letras maiúsculas (A-Z)</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={incluirMinusculas}
                    onChange={(e) => setIncluirMinusculas(e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-300">Letras minúsculas (a-z)</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={incluirNumeros}
                    onChange={(e) => setIncluirNumeros(e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-300">Números (0-9)</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={incluirSimbolos}
                    onChange={(e) => setIncluirSimbolos(e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-300">Símbolos (!@#$%^&*)</span>
                </label>
              </div>
              <Button 
                onClick={gerarSenha}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                size="lg"
              >
                <Lock className="mr-2 h-5 w-5" />
                Gerar Nova Senha
              </Button>
            </CardContent>
          </Card>
          {/* Painel de Resultado */}
          <Card className="bg-slate-800/80 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="mr-2 h-6 w-6 text-green-400" />
                Sua Senha Gerada
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Campo da Senha */}
              <div>
                <div className="relative">
                  <input
                    type={senhaVisivel ? "text" : "password"}
                    value={senha}
                    readOnly
                    placeholder="Clique em 'Gerar Nova Senha' para começar"
                    className="w-full p-4 bg-slate-700 border border-slate-600 rounded-lg text-white font-mono text-sm pr-20"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                    <button
                      onClick={() => setSenhaVisivel(!senhaVisivel)}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                      title={senhaVisivel ? "Ocultar senha" : "Mostrar senha"}
                    >
                      {senhaVisivel ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={copiarSenha}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                      title="Copiar senha"
                    >
                      {copiado ? (
                        <span className="text-green-400 text-xs">✓</span>
                      ) : (
                        <span className="text-xs">📋</span>
                      )}
                    </button>
                  </div>
                </div>
                {copiado && (
                  <p className="text-green-400 text-sm mt-2">Senha copiada para a área de transferência!</p>
                )}
              </div>
              {/* Medidor de Força */}
              {senha && !senha.includes('Selecione') && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-medium">Força da Senha:</span>
                    <Badge 
                      variant="outline" 
                      className={
                        `${forcaSenha.cor === 'red' ? 'text-red-400 border-red-400' : ''}` +
                        `${forcaSenha.cor === 'orange' ? 'text-orange-400 border-orange-400' : ''}` +
                        `${forcaSenha.cor === 'yellow' ? 'text-yellow-400 border-yellow-400' : ''}` +
                        `${forcaSenha.cor === 'green' ? 'text-green-400 border-green-400' : ''}` +
                        `${forcaSenha.cor === 'emerald' ? 'text-emerald-400 border-emerald-400' : ''}`
                      }
                    >
                      {forcaSenha.nivel}
                    </Badge>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        forcaSenha.cor === 'red' ? 'bg-red-500' :
                        forcaSenha.cor === 'orange' ? 'bg-orange-500' :
                        forcaSenha.cor === 'yellow' ? 'bg-yellow-500' :
                        forcaSenha.cor === 'green' ? 'bg-green-500' :
                        'bg-emerald-500'
                      }`}
                      style={{ width: `${(forcaSenha.pontos / 8) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
              {/* Dicas de Segurança */}
              <Card className="bg-blue-900/30 border-blue-500/30">
                <CardContent className="p-4">
                  <h4 className="text-white font-medium mb-2 flex items-center">
                    <AlertTriangle className="mr-2 h-4 w-4 text-blue-400" />
                    Dicas de Segurança
                  </h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Nunca reutilize senhas entre diferentes contas</li>
                    <li>• Use um gerenciador de senhas confiável</li>
                    <li>• Ative autenticação de dois fatores quando possível</li>
                    <li>• Atualize senhas importantes regularmente</li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default Gerador;
