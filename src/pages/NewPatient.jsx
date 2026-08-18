import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom' // Redirect ke liye naya import

export default function NewPatient() {
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    gender: 'Male',
    symptoms: ''
  })
  
  // Loading state control karne ke liye
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true) // Loading shuru
    
    // Fake Backend API Delay (1.5 seconds) - Yeh ekdum real feel dega!
    setTimeout(() => {
      setIsSubmitting(false)
      // Data save hote hi automatically Mapping page par bhej do
      navigate('/mapping')
    }, 1500)
  }

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Add New Patient</h2>
        <p className="text-slate-500 font-medium mb-8">Enter patient demographics and initial clinical notes.</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="e.g. Ayush"
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="e.g. Sharma"
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Age</label>
              <input 
                type="number" 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="e.g. 45"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Gender</label>
              <select 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={formData.gender}
                onChange={(e) => setFormData({...formData, gender: e.target.value})}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Primary Symptoms / NAMASTE Notes</label>
            <textarea 
              rows="4"
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
              placeholder="Describe symptoms here... (e.g., Amavata symptoms like joint pain)"
              value={formData.symptoms}
              onChange={(e) => setFormData({...formData, symptoms: e.target.value})}
            ></textarea>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`w-full font-bold py-3 px-6 rounded-xl transition-all shadow-sm flex justify-center items-center ${
                isSubmitting 
                  ? 'bg-indigo-400 text-white cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-md'
              }`}
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin mr-2 text-xl">↻</span> Saving Record...
                </>
              ) : (
                'Save Patient Record'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}