// app/page.tsx - Versão com textos corrigidos
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">⚖️</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">LegalEase AI</span>
          </div>
          <div className="flex items-center space-x-6">
            <Link href="/signin" className="text-gray-700 hover:text-blue-600 font-medium">
              Entrar
            </Link>
            <Link 
              href="/signup" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
            >
              Começar Agora
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Entenda seus contratos em 
            <span className="text-blue-600"> minutos</span>, 
            sem juridiquês
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
            Upload do contrato • Resumo em linguagem simples • Tire dúvidas com IA especializada
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link 
              href="/signup"
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-3 rounded-lg font-medium"
            >
              🚀 Teste Grátis Agora
            </Link>
            <Link 
              href="/dashboard"
              className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 text-lg px-8 py-3 rounded-lg font-medium"
            >
              📽️ Ver Demonstração
            </Link>
          </div>
          
          {/* Stats */}
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600">+2.000</div>
                <div className="text-gray-600">contratos analisados</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">95%</div>
                <div className="text-gray-600">de precisão</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">24/7</div>
                <div className="text-gray-600">disponível</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">Como Funciona</h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Três passos simples para entender qualquer contrato
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: "1",
                title: "Upload do Contrato",
                description: "Envie um PDF ou DOC de forma segura e criptografada"
              },
              {
                step: "2", 
                title: "Análise Inteligente",
                description: "IA identifica pontos críticos e riscos automaticamente"
              },
              {
                step: "3",
                title: "Tire suas Dúvidas", 
                description: "Chat em tempo real para esclarecer qualquer ponto"
              }
            ].map((item) => (
              <div key={item.step} className="text-center p-6">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos e Preços */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Planos e Preços
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Plano Básico */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Básico</h3>
              <div className="text-4xl font-bold text-blue-600 mb-6">R$ 25/mês</div>
              <ul className="space-y-4 mb-8">
                {['1 contrato por mês', '3 perguntas incluídas', 'Suporte por email', 'Análise simplificada'].map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600">
                    <CheckIcon className="text-green-500 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link 
                href="/signup"
                className="block w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
              >
                Começar Agora
              </Link>
            </div>

            {/* Plano Premium */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-500 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Popular
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Premium</h3>
              <div className="text-4xl font-bold text-blue-600 mb-6">R$ 79/mês</div>
              <ul className="space-y-4 mb-8">
                {['5 contratos por mês', 'Perguntas ilimitadas', 'Suporte prioritário', 'Análise detalhada', 'Exportação em PDF'].map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600">
                    <CheckIcon className="text-green-500 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link 
                href="/signup"
                className="block w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
              >
                Começar Agora
              </Link>
            </div>

            {/* Plano Empresarial */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Empresarial</h3>
              <div className="text-4xl font-bold text-blue-600 mb-6">Sob Consulta</div>
              <ul className="space-y-4 mb-8">
                {['Contratos ilimitados', 'Usuários múltiplos', 'Suporte dedicado', 'API access', 'Customização'].map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600">
                    <CheckIcon className="text-green-500 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link 
                href="/signup"
                className="block w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition text-center"
              >
                Falar com Vendas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold text-white mb-4">LegalEase AI</div>
          <p className="text-gray-400">© 2024 LegalEase AI. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

// Componente de ícone de check
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  )
}