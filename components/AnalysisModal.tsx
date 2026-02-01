
import React from 'react';
import { GrowthAnalysis } from '../types';

interface AnalysisModalProps {
  analysis: GrowthAnalysis | null;
  onClose: () => void;
  loading: boolean;
}

const AnalysisModal: React.FC<AnalysisModalProps> = ({ analysis, onClose, loading }) => {
  if (!analysis && !loading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <h2 className="text-2xl font-black">AI Growth Analysis</h2>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {loading ? (
            <div className="py-20 text-center space-y-4">
              <div className="flex justify-center">
                <div className="size-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
              </div>
              <p className="text-gray-500 font-medium">Gemini is analyzing your store data...</p>
            </div>
          ) : (
            analysis && (
              <div className="space-y-6">
                <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                  <h3 className="text-lg font-bold text-primary mb-2">{analysis.headline}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{analysis.strategy}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Recommended Budget</p>
                    <p className="text-xl font-black text-gray-900">{analysis.recommendedBudget}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Expected ROAS</p>
                    <p className="text-xl font-black text-primary">{analysis.expectedRoas}</p>
                  </div>
                </div>

                <button 
                  onClick={onClose}
                  className="w-full h-14 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-primary/20"
                >
                  Apply Strategy
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalysisModal;
