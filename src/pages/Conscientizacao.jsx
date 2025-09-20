import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { AlertTriangle, Shield, Lock } from 'lucide-react';

function Conscientizacao() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Conscientização sobre Senhas Seguras
        </h2>
        <div className="space-y-8">
          <Card className="bg-slate-800/80 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <AlertTriangle className="mr-2 h-6 w-6 text-red-400" />
                Riscos de Senhas Fracas
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>
                Senhas fracas são a principal porta de entrada para cibercriminosos. Elas podem ser facilmente quebradas através de:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Ataques de força bruta:</strong> Tentativas automatizadas de milhões de combinações</li>
                <li><strong>Ataques de dicionário:</strong> Uso de palavras comuns e suas variações</li>
                <li><strong>Engenharia social:</strong> Exploração de informações pessoais públicas</li>
                <li><strong>Vazamentos de dados:</strong> Reutilização de senhas já comprometidas</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/80 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Shield className="mr-2 h-6 w-6 text-green-400" />
                Características de Senhas Fortes
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <p>Uma senha forte deve conter:</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Badge variant="outline" className="text-green-400 border-green-400">✓ Mínimo 12 caracteres</Badge>
                  <Badge variant="outline" className="text-green-400 border-green-400">✓ Letras maiúsculas</Badge>
                  <Badge variant="outline" className="text-green-400 border-green-400">✓ Letras minúsculas</Badge>
                </div>
                <div className="space-y-2">
                  <Badge variant="outline" className="text-green-400 border-green-400">✓ Números</Badge>
                  <Badge variant="outline" className="text-green-400 border-green-400">✓ Símbolos especiais</Badge>
                  <Badge variant="outline" className="text-green-400 border-green-400">✓ Única para cada conta</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/80 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Lock className="mr-2 h-6 w-6 text-blue-400" />
                Melhores Práticas
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-white mb-2">Faça:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Use gerenciadores de senha</li>
                    <li>• Ative autenticação de dois fatores</li>
                    <li>• Atualize senhas regularmente</li>
                    <li>• Use frases-senha memoráveis</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Evite:</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Informações pessoais óbvias</li>
                    <li>• Sequências numéricas simples</li>
                    <li>• Reutilizar senhas</li>
                    <li>• Compartilhar credenciais</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default Conscientizacao;
