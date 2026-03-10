import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Activity, HeartPulse, Scale, Stethoscope, ExternalLink } from 'lucide-react';
import { translations, Language } from './translations';

interface ProjectsPageProps {
  lang: Language;
  onBack: () => void;
}

export default function ProjectsPage({ lang, onBack }: ProjectsPageProps) {
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-600 selection:bg-emerald-500/20 pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors mb-12 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.projectsPage.backToHome}
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <Activity className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              {t.projectsPage.title}
            </h1>
          </div>

          <div className="space-y-8">
            {/* Project 1 */}
            <motion.a 
              href={t.projectsPage.items[0].link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="block bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 transition-all group cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center shrink-0 border border-teal-100">
                    <HeartPulse className="w-6 h-6 text-teal-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{t.projectsPage.items[0].title}</h2>
                </div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold uppercase tracking-wider shrink-0 self-start">
                  {t.projectsPage.status.active}
                </div>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t.projectsPage.items[0].description}
              </p>
              <div className="mt-6 flex items-center gap-2 text-emerald-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {t.projectsPage.visitWebsite} <ExternalLink className="w-4 h-4" />
              </div>
            </motion.a>

            {/* Project 2 */}
            <motion.a 
              href={t.projectsPage.items[1].link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="block bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 transition-all group cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 border border-blue-100">
                    <Scale className="w-6 h-6 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{t.projectsPage.items[1].title}</h2>
                </div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold uppercase tracking-wider shrink-0 self-start">
                  {t.projectsPage.status.active}
                </div>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t.projectsPage.items[1].description}
              </p>
              <div className="mt-6 flex items-center gap-2 text-emerald-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {t.projectsPage.visitWebsite} <ExternalLink className="w-4 h-4" />
              </div>
            </motion.a>

            {/* Project 3 */}
            <motion.a 
              href={t.projectsPage.items[2].link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="block bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 transition-all group cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center shrink-0 border border-amber-100">
                    <Stethoscope className="w-6 h-6 text-amber-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{t.projectsPage.items[2].title}</h2>
                </div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-wider shrink-0 self-start">
                  {t.projectsPage.status.inDevelopment}
                </div>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t.projectsPage.items[2].description}
              </p>
              <div className="mt-6 flex items-center gap-2 text-emerald-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {t.projectsPage.visitWebsite} <ExternalLink className="w-4 h-4" />
              </div>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
