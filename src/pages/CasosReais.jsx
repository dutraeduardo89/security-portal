import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { AlertTriangle } from 'lucide-react';

function CasosReais() {
  const casos = [
    {
      ano: "2022",
      empresa: "NordPass",
      descricao: "Relatório revelou que '123456' é a senha mais usada no Brasil",
      impacto: "Milhões de usuários vulneráveis",
      cor: "red"
    },
    {
      ano: "2018",
      empresa: "Netshoes",
      descricao: "Vazamento de dados de 2 milhões de clientes",
      impacto: "R$ 500 mil de multa",
      cor: "orange"
    },
    {
      ano: "2018",
      empresa: "Banco Inter",
      descricao: "19 mil correntistas tiveram dados expostos",
      impacto: "R$ 1 milhão de multa",
      cor: "yellow"
    },
    {
      ano: "2014",
      empresa: "eBay",
      descricao: "145 milhões de contas comprometidas por 229 dias",
      impacto: "Dados pessoais e senhas expostos",
      cor: "red"
    },
    {
      ano: "2013",
      empresa: "Yahoo",
      descricao: "3 bilhões de usuários afetados",
      impacto: "Maior vazamento da história",
      cor: "red"
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Casos Reais de Vazamentos
        </h2>
        <div className="space-y-6">
          {casos.map((caso, index) => (
            <Card key={index} className="bg-slate-800/80 border-slate-700 hover:bg-slate-800 transition-colors">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-2">
                      <Badge variant="outline" className="text-blue-400 border-blue-400">
                        {caso.ano}
                      </Badge>
                      <h3 className="text-xl font-semibold text-white">{caso.empresa}</h3>
                    </div>
                    <p className="text-gray-300 mb-2">{caso.descricao}</p>
                    <p className="text-sm text-gray-400">Impacto: {caso.impacto}</p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <AlertTriangle className={`h-8 w-8 ${
                      caso.cor === 'red' ? 'text-red-400' : 
                      caso.cor === 'orange' ? 'text-orange-400' : 
                      'text-yellow-400'
                    }`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Card className="bg-blue-900/30 border-blue-500/30">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold text-white mb-4">
                Lições Aprendidas
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Estes casos demonstram que nenhuma organização está imune a ataques cibernéticos. 
                A implementação de senhas fortes, autenticação multifator e educação contínua dos usuários 
                são fundamentais para reduzir significativamente os riscos de comprometimento de dados.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default CasosReais;
