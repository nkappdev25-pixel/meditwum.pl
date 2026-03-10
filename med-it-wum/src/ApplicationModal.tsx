import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';
import { translations, Language } from './translations';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export default function ApplicationModal({ isOpen, onClose, lang }: ApplicationModalProps) {
  const t = translations[lang].application;
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    // Web3Forms required fields
    formData.append("access_key", "49415088-8ad9-451e-90a4-3ea9df75af98");
    formData.append("subject", `New MedIT Application from ${formData.get('fullName') || 'Applicant'}`);
    formData.append("from_name", "MedIT Application Form");
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        setIsSubmitted(true);
      } else {
        console.error("Form submission failed:", data);
        alert(lang === 'en' ? "Something went wrong. Please try again." : "Coś poszło nie tak. Spróbuj ponownie.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert(lang === 'en' ? "Something went wrong. Please check your connection and try again." : "Coś poszło nie tak. Sprawdź połączenie i spróbuj ponownie.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-xl font-bold text-slate-900">{t.title}</h2>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  {lang === 'en' ? 'Application Submitted!' : 'Aplikacja Wysłana!'}
                </h3>
                <p className="text-slate-600 max-w-md leading-relaxed">
                  {t.thankYou}
                </p>
                <button 
                  onClick={onClose}
                  className="mt-8 bg-slate-900 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-800 transition-colors"
                >
                  {t.close}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                {/* 1. Basic Information */}
                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">{t.sections.basicInfo}</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">{t.fields.fullName} *</label>
                      <input required name="fullName" type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">{t.fields.email} *</label>
                      <input required name="email" type="email" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">{t.fields.phone}</label>
                      <input name="phone" type="tel" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">{t.fields.faculty} *</label>
                      <input required name="faculty" type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">{t.fields.year} *</label>
                      <input required name="year" type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" />
                    </div>
                  </div>
                </section>

                {/* 2. Motivation */}
                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">{t.sections.motivation}</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        {t.fields.whyJoin} *
                        <span className="block text-xs text-slate-500 font-normal mt-0.5">{t.fields.whyJoinPlaceholder}</span>
                      </label>
                      <textarea required name="whyJoin" rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-3">
                        {t.fields.areasOfInterest} *
                        <span className="block text-xs text-slate-500 font-normal mt-0.5">{t.fields.areasOfInterestSubtitle}</span>
                      </label>
                      <div className="space-y-2.5">
                        {Object.values(t.fields.areas).map((area, i) => (
                          <label key={i} className="flex items-start gap-3 cursor-pointer group">
                            <div className="relative flex items-center justify-center mt-0.5">
                              <input type="checkbox" name="areasOfInterest" value={area} className="peer sr-only" />
                              <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-all" />
                              <CheckCircle2 className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                            </div>
                            <span className="text-sm text-slate-700 group-hover:text-slate-900">{area}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* 3. Skills & Background */}
                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">{t.sections.skills}</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-3">{t.fields.hasExperience} *</label>
                      <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input required type="radio" name="hasExperience" value="yes" className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-slate-300" />
                          <span className="text-sm text-slate-700">{t.fields.yes}</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input required type="radio" name="hasExperience" value="no" className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-slate-300" />
                          <span className="text-sm text-slate-700">{t.fields.no}</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        {t.fields.experienceDesc}
                        <span className="block text-xs text-slate-500 font-normal mt-0.5">{t.fields.experienceDescPlaceholder}</span>
                      </label>
                      <textarea name="experienceDesc" rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-3">{t.fields.hasResearch} *</label>
                      <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input required type="radio" name="hasResearch" value="yes" className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-slate-300" />
                          <span className="text-sm text-slate-700">{t.fields.yes}</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input required type="radio" name="hasResearch" value="no" className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-slate-300" />
                          <span className="text-sm text-slate-700">{t.fields.no}</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">{t.fields.researchDesc}</label>
                      <textarea name="researchDesc" rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none" />
                    </div>
                  </div>
                </section>

                {/* 4. Project Participation */}
                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">{t.sections.participation}</h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">{t.fields.contribution} *</label>
                    <div className="space-y-2.5">
                      {Object.values(t.fields.contributions).map((contrib, i) => (
                        <label key={i} className="flex items-start gap-3 cursor-pointer group">
                          <div className="relative flex items-center justify-center mt-0.5">
                            <input type="checkbox" name="contribution" value={contrib} className="peer sr-only" />
                            <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-all" />
                            <CheckCircle2 className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                          </div>
                          <span className="text-sm text-slate-700 group-hover:text-slate-900">{contrib}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </section>

                {/* 5. Commitment */}
                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">{t.sections.commitment}</h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3 leading-relaxed">{t.fields.commitmentDesc} *</label>
                    <div className="space-y-3">
                      {Object.entries(t.fields.commitments).map(([key, val], i) => (
                        <label key={i} className="flex items-center gap-3 cursor-pointer">
                          <input required type="radio" name="commitment" value={val} className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-slate-300" />
                          <span className="text-sm text-slate-700">{val}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </section>

                {/* 6. Leadership */}
                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">{t.sections.leadership}</h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3 leading-relaxed">{t.fields.leadershipDesc} *</label>
                    <div className="space-y-3">
                      {Object.entries(t.fields.leaderships).map(([key, val], i) => (
                        <label key={i} className="flex items-center gap-3 cursor-pointer">
                          <input required type="radio" name="leadership" value={val} className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-slate-300" />
                          <span className="text-sm text-slate-700">{val}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </section>

                {/* 7. Initiative */}
                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">{t.sections.initiative}</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-3">{t.fields.hasIdea} *</label>
                      <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input required type="radio" name="hasIdea" value="yes" className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-slate-300" />
                          <span className="text-sm text-slate-700">{t.fields.yes}</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input required type="radio" name="hasIdea" value="no" className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-slate-300" />
                          <span className="text-sm text-slate-700">{t.fields.no}</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">{t.fields.ideaDesc}</label>
                      <textarea name="ideaDesc" rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none" />
                    </div>
                  </div>
                </section>

                {/* 8. Additional Info */}
                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">{t.sections.additional}</h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      {t.fields.additionalInfo}
                      <span className="block text-xs text-slate-500 font-normal mt-0.5">{t.fields.additionalInfoPlaceholder}</span>
                    </label>
                    <textarea name="additionalInfo" rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none" />
                  </div>
                </section>

                <div className="pt-6 border-t border-slate-100">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-emerald-600 text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:shadow-emerald-600/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {lang === 'en' ? 'Submitting...' : 'Wysyłanie...'}
                      </>
                    ) : (
                      t.submit
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
