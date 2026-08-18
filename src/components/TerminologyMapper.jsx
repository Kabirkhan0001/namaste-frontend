import React, { useState } from 'react'

export default function TerminologyMapper() {
  const [search, setSearch] = useState('')
  const [mapping, setMapping] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  // Asali API jaisa feel dene ke liye logic
  const handleSearch = (term) => {
    setSearch(term)
    
    if (term.length < 2) {
      setMapping(null)
      return
    }

    setIsLoading(true)
    
    // 0.6 second ka fake delay taaki search natural lage
    setTimeout(() => {
      const lowerTerm = term.toLowerCase()
      
      if (lowerTerm.includes('ama')) {
        setMapping({
          ayush: { term: 'Amavata', code: 'NAM-AY-0012', desc: 'Disease of joints caused by accumulation of Ama and Vata.' },
          icd: { term: 'Rheumatoid Arthritis', code: 'FA20.0', desc: 'A chronic inflammatory disorder affecting many joints.' }
        })
      } else if (lowerTerm.includes('jwa') || lowerTerm.includes('fever')) {
        setMapping({
          ayush: { term: 'Jwara', code: 'NAM-AY-0105', desc: 'Condition characterized by elevated body temperature and body ache.' },
          icd: { term: 'Fever, unspecified', code: 'MG26', desc: 'Elevated body temperature above the normal daily variation.' }
        })
      } else {
        setMapping(null)
      }
      setIsLoading(false)
    }, 600)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Smart Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-xl text-slate-400">🔍</span>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Enter traditional diagnosis (e.g., Amavata, Jwara)..."
          className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-700 font-medium text-lg shadow-sm"
        />
        {isLoading && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <span className="animate-spin text-indigo-500 text-xl">↻</span>
          </div>
        )}
      </div>

      {/* Quick Suggestion Pills (Hackathon Demo Trick) */}
      <div className="flex items-center space-x-3 text-sm">
        <span className="text-slate-500 font-bold">Quick Select:</span>
        <button onClick={() => handleSearch('Amavata')} className="px-3 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 rounded-full font-medium transition-colors">
          Amavata (Arthritis)
        </button>
        <button onClick={() => handleSearch('Jwara')} className="px-3 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 rounded-full font-medium transition-colors">
          Jwara (Fever)
        </button>
      </div>

      {/* Results Panel */}
      {mapping && !isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in mt-8 relative">
          
          {/* NAMASTE Card */}
          <div className="bg-amber-50 border border-amber-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 bg-amber-100 px-3 py-1 rounded-full">NAMASTE Terminology</span>
              <span className="text-sm font-mono font-bold text-slate-700 bg-white px-2 py-1 rounded border border-amber-100">{mapping.ayush.code}</span>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-2">{mapping.ayush.term}</h3>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed font-medium">{mapping.ayush.desc}</p>
          </div>

          {/* ICD-11 Card */}
          <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 bg-blue-100 px-3 py-1 rounded-full">ICD-11 Equivalent</span>
              <span className="text-sm font-mono font-bold text-slate-700 bg-white px-2 py-1 rounded border border-blue-100">{mapping.icd.code}</span>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-2">{mapping.icd.term}</h3>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed font-medium">{mapping.icd.desc}</p>
          </div>
          
        </div>
      )}

      {/* Empty State / Not Found State */}
      {!mapping && search.length > 2 && !isLoading && (
        <div className="text-center py-12 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl">
          <span className="text-3xl mb-2 block">🧐</span>
          <p className="text-slate-500 font-medium">No direct ICD-11 mapping found for "{search}".</p>
          <button className="mt-4 text-indigo-600 font-bold hover:underline text-sm">Request Manual Mapping</button>
        </div>
      )}
    </div>
  )
}