import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, Brain, Stethoscope, Code, 
  Database, ShieldCheck, ChevronRight, Terminal,
  Network, Cpu, Users, ArrowRight, Globe
} from 'lucide-react';
import { translations, Language } from './translations';
import ApplicationModal from './ApplicationModal';
import ProjectsPage from './ProjectsPage';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'projects'>('home');
  const t = translations[lang];

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'pl' : 'en');
  };

  if (currentPage === 'projects') {
    return <ProjectsPage lang={lang} onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-white text-slate-600 selection:bg-emerald-500/20">
      <ApplicationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        lang={lang} 
      />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-emerald-600" />
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">
              MED IT <span className="text-emerald-600">WUM</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#mission" className="hover:text-emerald-600 transition-colors">{t.nav.mission}</a>
            <a href="#projects" className="hover:text-emerald-600 transition-colors">{t.nav.projects}</a>
            <a href="#tools" className="hover:text-emerald-600 transition-colors">{t.nav.tools}</a>
            <a href="#manifesto" className="hover:text-emerald-600 transition-colors">{t.nav.manifesto}</a>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'PL' : 'EN'}
            </button>
            <button 
              onClick={() => setCurrentPage('projects')}
              className="hidden sm:flex bg-slate-100 text-slate-700 border border-slate-200 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm font-semibold hover:bg-slate-200 transition-all items-center gap-2"
            >
              {t.hero.viewProjects}
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-100 transition-all flex items-center gap-2"
            >
              {t.nav.joinUs} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(16,185,129,0.08)_0%,transparent_60%)]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono mb-8">
                <Terminal className="w-3 h-3" />
                <span>{t.hero.initSequence}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight mb-8">
                {t.hero.title1} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                  {t.hero.title2}
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed">
               {t.hero.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-emerald-600/20"
                >
                  {t.hero.applyNow} <ChevronRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setCurrentPage('projects')}
                  className="bg-slate-800 text-white px-8 py-4 rounded-full font-semibold hover:bg-slate-900 transition-all shadow-lg shadow-slate-800/20"
                >
                  {t.hero.viewProjects}
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:flex justify-center items-center"
            >
              <img 
                src="/club-logo.png" 
                alt="MED IT WUM Logo" 
                className="w-full max-w-lg object-contain mix-blend-multiply"
                onError={(e) => {
                  // Hide the image if the logo hasn't been uploaded yet
                  e.currentTarget.style.display = 'none';
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Brand Voice */}
      <section id="mission" className="py-24 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{t.mission.title}</h2>
                <div className="text-lg text-slate-600 leading-relaxed mb-8 space-y-4">
                  <p>{t.mission.p1}</p>
                  <p>{t.mission.p2}</p>
                  <p>{t.mission.p3}</p>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6">
                  <h4 className="text-slate-900 font-semibold mb-3">{t.mission.goalTitle}</h4>
                  <ul className="space-y-2">
                    {t.mission.goals.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 blur-3xl rounded-full" />
                <div className="relative bg-white border border-slate-100 rounded-2xl p-8 shadow-xl shadow-slate-200/50">
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Users className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-semibold text-xl">{t.mission.howWeWorkTitle}</h3>
                      <p className="text-sm text-slate-500">{t.mission.howWeWorkSubtitle}</p>
                    </div>
                  </div>
                  <div className="text-slate-600 space-y-4">
                    <p>{t.mission.howWeWorkP1}</p>
                    <ul className="space-y-2 mb-4">
                      {t.mission.howWeWorkBullets.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p>{t.mission.howWeWorkP2}</p>
                    <p>{t.mission.howWeWorkP3}</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Projects Gallery */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{t.projects.title}</h2>
              <p className="text-slate-600 max-w-2xl">{t.projects.description}</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Brain className="w-6 h-6 text-emerald-600" />,
                  ...t.projects.items[0]
                },
                {
                  icon: <Activity className="w-6 h-6 text-teal-600" />,
                  ...t.projects.items[1]
                },
                {
                  icon: <Stethoscope className="w-6 h-6 text-emerald-500" />,
                  ...t.projects.items[2]
                },
                {
                  icon: <Network className="w-6 h-6 text-emerald-600" />,
                  ...t.projects.items[3]
                }
              ].map((project, i) => (
                <div key={i} className="group bg-white border border-slate-200 hover:border-emerald-300 rounded-2xl p-6 transition-all hover:shadow-xl hover:shadow-emerald-500/5 flex flex-col">
                  <div className="mb-6 bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center border border-emerald-100 group-hover:border-emerald-300 group-hover:bg-emerald-100 transition-colors">
                    {project.icon}
                  </div>
                  <div className="text-xs font-mono text-emerald-600 mb-3 uppercase tracking-wider font-semibold">{project.category}</div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">{project.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">{project.desc}</p>
                  <ul className="space-y-2 mt-auto pt-4 border-t border-slate-100">
                    {project.bullets.map((bullet, j) => (
                      <li key={j} className="text-xs text-slate-500 flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Platforms & Tools */}
      <section id="tools" className="py-24 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{t.tools.title}</h2>
              <p className="text-slate-600 max-w-3xl mx-auto leading-relaxed">
                {t.tools.description.split('AI models, development platforms, and automation tools')[0]}
                <span className="font-semibold text-slate-800">
                  {lang === 'en' ? 'AI models, development platforms, and automation tools' : 'modele AI, platformy programistyczne i narzędzia automatyzacji'}
                </span>
                {lang === 'en' ? t.tools.description.split('AI models, development platforms, and automation tools')[1] : t.tools.description.split('modele AI, platformy programistyczne i narzędzia automatyzacji')[1]}
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: <Brain className="w-6 h-6" />,
                  tools: [
                    { name: "ChatGPT / GPT-5", file: "chatgpt.svg" },
                    { name: "Claude", file: "claude.svg" },
                    { name: "Gemini", file: "gemini.svg" },
                    { name: "Grok", file: "grok.svg" },
                    { name: "Perplexity", file: "perplexity.svg" },
                    { name: "DeepSeek", file: "deepseek.svg" }
                  ],
                  ...t.tools.categories[0]
                },
                {
                  icon: <Code className="w-6 h-6" />,
                  tools: [
                    { name: "Replit", file: "replit.svg" },
                    { name: "BOLT", file: "bolt.svg" },
                    { name: "Lovable", file: "lovable.svg" },
                    { name: "Cursor", file: "cursor.svg" }
                  ],
                  ...t.tools.categories[1]
                },
                {
                  icon: <Network className="w-6 h-6" />,
                  tools: [
                    { name: "Replit Deploy", file: "replit.svg" },
                    { name: "BOLT", file: "bolt.svg" },
                    { name: "Lovable", file: "lovable.svg" }
                  ],
                  ...t.tools.categories[2]
                },
                {
                  icon: <Cpu className="w-6 h-6" />,
                  tools: [
                    { name: "Make.com", file: "make.svg" },
                    { name: "Postman", file: "postman.svg" }
                  ],
                  ...t.tools.categories[3]
                }
              ].map((category, i) => (
               <div key={i} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-emerald-600 bg-emerald-50 p-3 rounded-xl">{category.icon}</div>
                    <h3 className="text-xl font-semibold text-slate-900">{category.title}</h3>
                  </div>
                  <p className="text-slate-600 text-sm mb-6 leading-relaxed">{category.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {category.tools.map((tool, j) => (
                      <span key={j} className="group flex items-center gap-2 px-3 py-1.5 bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-200 shadow-sm hover:bg-white hover:border-emerald-200 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
                        <img 
                          src={`/logos/${tool.file}`} 
                          alt={`${tool.name} logo`} 
                          className="w-4 h-4 object-contain transition-transform group-hover:scale-110"
                          onError={(e) => {
                            // Hide the image if the logo hasn't been uploaded yet
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        {tool.name}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-slate-100 pt-5">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{t.tools.usedFor}</h4>
                    <ul className="space-y-3">
                      {category.uses.map((use, j) => (
                        <li key={j} className="text-sm text-slate-600 flex items-start gap-3">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1.5 shrink-0" />
                          <span>{use}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Recruitment Manifesto */}
      <section id="manifesto" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn>
            <Users className="w-12 h-12 text-emerald-600 mx-auto mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">
              {t.manifesto.title}
            </h2>
            <div className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-2xl mx-auto mb-12">
              <p className="mb-6">{t.manifesto.p1}</p>
              <ul className="space-y-4 text-left inline-block">
                {t.manifesto.bullets.map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white border border-emerald-100 rounded-2xl p-8 shadow-lg shadow-emerald-500/5 max-w-2xl mx-auto mb-12">
              <p className="text-emerald-800 font-medium italic">
                {t.manifesto.quote}
              </p>
            </div>
            <div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-emerald-600 text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:shadow-emerald-600/30"
              >
                {t.manifesto.applyBtn}
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 px-6 text-center text-sm text-slate-500 bg-slate-50">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-emerald-600" />
          <span className="font-display font-bold text-slate-900">MED IT WUM</span>
        </div>
        <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
        <div className="mt-4 font-mono text-xs text-emerald-600/70 font-medium">
          {t.footer.status}
        </div>
      </footer>
    </div>
  );
}
