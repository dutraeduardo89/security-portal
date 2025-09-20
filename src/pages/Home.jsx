import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { AlertTriangle, Lock, Shield, TrendingUp, Users } from 'lucide-react';

function Home({ navegarPara }) {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Proteja-se contra
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> Senhas Fracas</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Descubra como senhas vulneráveis podem comprometer sua segurança digital e aprenda a criar proteções eficazes contra ameaças cibernéticas.
            </p>
            {/* Estatística em destaque */}
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-6 mb-8 backdrop-blur-sm">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <AlertTriangle className="h-6 w-6 text-red-400" />
                <span className="text-red-400 font-semibold">ALERTA DE SEGURANÇA</span>
              </div>
              <p className="text-2xl font-bold text-white mb-2">123456</p>
              <p className="text-gray-300">é a senha mais usada no Brasil, podendo ser quebrada em menos de 1 segundo</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navegarPara('gerador')}
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
              >
                <Lock className="mr-2 h-5 w-5" />
                Gerar Senha Segura
              </Button>
              <Button 
                onClick={() => navegarPara('conscientizacao')}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Cards de Informação */}
      <section className="py-16 px-4 bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Por que a Segurança de Senhas é Crucial?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800/80 border-slate-700 hover:bg-slate-800 transition-colors">
              <CardHeader>
                <AlertTriangle className="h-12 w-12 text-red-400 mb-4" />
                <CardTitle className="text-white">Ameaças Crescentes</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  Mais de 10 milhões de senhas são vazadas mensalmente no Brasil, expondo dados pessoais e financeiros.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/80 border-slate-700 hover:bg-slate-800 transition-colors">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-yellow-400 mb-4" />
                <CardTitle className="text-white">Impacto Financeiro</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  Vazamentos de dados custam em média R$ 4,5 milhões por incidente para empresas brasileiras.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/80 border-slate-700 hover:bg-slate-800 transition-colors">
              <CardHeader>
                <Users className="h-12 w-12 text-green-400 mb-4" />
                <CardTitle className="text-white">Conscientização</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  Educação e ferramentas adequadas podem reduzir em 90% os riscos de comprometimento de contas.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
