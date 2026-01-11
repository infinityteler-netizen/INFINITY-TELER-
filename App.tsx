
import React from 'react';
import Navbar from './components/Navbar';
import SearchInterface from './components/SearchInterface';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] selection:bg-blue-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/20 blur-[120px] rounded-full"></div>
      </div>

      <Navbar />
      
      <main>
        <SearchInterface />
        
        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 border-t border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon="fa-bolt"
              title="Velocidade"
              description="Resultados instantâneos impulsionados pelo modelo Gemini 3 Pro de última geração."
            />
            <FeatureCard 
              icon="fa-shield-halved"
              title="Precisão"
              description="Respostas fundamentadas em buscas reais com citações de fontes confiáveis."
            />
            <FeatureCard 
              icon="fa-wand-magic-sparkles"
              title="Criatividade"
              description="Use o assistente para brainstorming, codificação ou criação de conteúdo."
            />
          </div>
        </section>

        {/* Call to Action */}
        <section className="max-w-7xl mx-auto px-6 py-32">
          <div className="glass rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Pronto para transformar sua pesquisa?</h2>
              <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                Junte-se a milhares de usuários que já estão utilizando o poder da IA para aprender mais rápido.
              </p>
              <button className="bg-white text-slate-950 px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-200 transition-all active:scale-95">
                Experimentar Agora
              </button>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 blur-[80px]"></div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <p className="text-slate-500 text-sm">
          &copy; 2024 Gemini Discovery Hub. Alimentado por Google Gemini API.
        </p>
      </footer>

      <ChatWidget />
    </div>
  );
};

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="glass p-8 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all hover:-translate-y-1 group">
    <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-colors">
      <i className={`fas ${icon} text-blue-500 text-xl`}></i>
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">
      {description}
    </p>
  </div>
);

export default App;
