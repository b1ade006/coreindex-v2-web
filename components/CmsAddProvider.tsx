
import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, 
  Upload, 
  FileText, 
  CheckCircle2, 
  Globe, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  AlertCircle,
  Building2,
  ChevronRight,
  Info,
  Layers,
  Database,
  Search,
  Zap,
  BarChart3,
  X,
  Camera,
  ImageIcon,
  RefreshCw,
  Download
} from 'lucide-react';
import { INDUSTRIES, USE_CASES } from '../constants';
import { Provider, FocusArea } from '../types';

interface Props {
  onBack: () => void;
}

const CmsAddProvider: React.FC<Props> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'manual' | 'spreadsheet'>('manual');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Dynamic Taxonomy State
  const [availableUseCases, setAvailableUseCases] = useState([...USE_CASES]);
  const [availableIndustries, setAvailableIndustries] = useState([...INDUSTRIES]);
  
  // Modal/Input State for adding new taxonomies
  const [newUseCaseName, setNewUseCaseName] = useState('');
  const [newIndustryName, setNewIndustryName] = useState('');
  const [showUseCaseInput, setShowUseCaseInput] = useState(false);
  const [showIndustryInput, setShowIndustryInput] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<Provider>>({
    name: '',
    tagline: '',
    website: '',
    location: '',
    founded: new Date().getFullYear().toString(),
    minProjectSize: '$10,000+',
    hourlyRate: '$150 - $199 / hr',
    employees: '50 - 249',
    description: '',
    fullDescription: '',
    industries: [],
    useCases: [],
    verified: false,
    rating: 0,
    reviewsCount: 0,
    logo: 'https://picsum.photos/seed/placeholder/200/200',
    screenshot: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    serviceFocus: [{ label: 'AI Development', percentage: 100 }],
    industryFocus: [{ label: 'Technology', percentage: 100 }]
  });

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulation of data processing and population across system
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const handleSpreadsheetImport = () => {
    setIsSubmitting(true);
    // Simulation of spreadsheet parsing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  const downloadCsvTemplate = () => {
    const headers = ['name', 'website', 'tagline', 'industries', 'use_cases', 'location', 'min_project_size', 'hourly_rate', 'employees', 'description', 'full_description'];
    const exampleRow = ['Neural Dynamics', 'https://neural.ai', 'The future of enterprise search', 'Fintech;Healthcare', 'Generative AI;NLP', 'San Francisco, CA', '$10,000+', '$150 - $199 / hr', '50 - 249', 'Boutique AI agency specializing in RAG.', 'Neural Dynamics is a global leader in high-security enterprise AI implementation...'];
    
    const csvContent = [
      headers.join(','),
      exampleRow.map(field => `"${field.replace(/"/g, '""')}"`).join(',')
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'coreindex_provider_template.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleSelection = (list: string[], item: string, key: 'industries' | 'useCases') => {
    const updated = list.includes(item) 
      ? list.filter(i => i !== item)
      : [...list, item];
    setFormData({ ...formData, [key]: updated });
  };

  const addNewUseCase = () => {
    if (newUseCaseName.trim()) {
      const newItem = { id: `custom-uc-${Date.now()}`, name: newUseCaseName.trim(), icon: <Zap className="w-4 h-4" /> };
      setAvailableUseCases([...availableUseCases, newItem]);
      setNewUseCaseName('');
      setShowUseCaseInput(false);
    }
  };

  const addNewIndustry = () => {
    if (newIndustryName.trim()) {
      const newItem = { id: `custom-ind-${Date.now()}`, name: newIndustryName.trim(), icon: <Building2 className="w-4 h-4" />, count: 0 };
      setAvailableIndustries([...availableIndustries, newItem]);
      setNewIndustryName('');
      setShowIndustryInput(false);
    }
  };

  const simulateAssetUpload = (type: 'logo' | 'screenshot') => {
    const randomId = Math.floor(Math.random() * 1000);
    if (type === 'logo') {
      setFormData(prev => ({ ...prev, logo: `https://picsum.photos/seed/${randomId}/200/200` }));
    } else {
      setFormData(prev => ({ ...prev, screenshot: `https://images.unsplash.com/photo-${1551288049 + randomId}?auto=format&fit=crop&w=1200&q=80` }));
    }
  };

  if (isSuccess) {
    return (
      <div className="p-12 flex flex-col items-center justify-center min-h-[80vh] text-center animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-8 shadow-inner border border-green-100">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-[32px] font-black text-slate-900 tracking-tight mb-4">Provider Node Synchronized.</h2>
        <p className="text-[16px] text-slate-500 font-medium max-w-md mx-auto mb-10 leading-relaxed">
          The new provider data has been propagated across the global directory, search index, and neural matching engine.
        </p>
        <div className="flex gap-4">
          <button 
            onClick={onBack}
            className="px-8 py-3.5 bg-slate-900 text-white rounded-xl font-black text-[14px] hover:bg-black transition-all"
          >
            Manage Providers
          </button>
          <button 
            onClick={() => { setIsSuccess(false); setFormData({ ...formData, name: '' }); }}
            className="px-8 py-3.5 bg-white border border-slate-200 rounded-xl font-black text-[14px] hover:bg-slate-50 transition-all"
          >
            Add Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[1000px] mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-[28px] font-black text-slate-900 tracking-tight">Onboard New Provider</h2>
          <p className="text-slate-500 font-medium">Add a new AI agency to the CoreIndex ecosystem.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setActiveTab('manual')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all ${activeTab === 'manual' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            Manual Entry
          </button>
          <button 
            onClick={() => setActiveTab('spreadsheet')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all ${activeTab === 'spreadsheet' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            Bulk Import
          </button>
        </div>
      </div>

      {activeTab === 'manual' ? (
        <form onSubmit={handleManualSubmit} className="space-y-8 pb-20">
          {/* Section 1: Basic Identity */}
          <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                  <Building2 className="w-5 h-5" />
               </div>
               <h3 className="text-[18px] font-black text-slate-900">Agency Identity</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Agency Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g. Neural Dynamics"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Official Website</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    required
                    type="url" 
                    className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                    value={formData.website}
                    onChange={e => setFormData({...formData, website: e.target.value})}
                    placeholder="https://agency.ai"
                  />
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Short Tagline</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                  value={formData.tagline}
                  onChange={e => setFormData({...formData, tagline: e.target.value})}
                  placeholder="The future of enterprise cognitive search..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Headquarters</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                  placeholder="San Francisco, CA"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Founded Year</label>
                <input 
                  required
                  type="number" 
                  className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                  value={formData.founded}
                  onChange={e => setFormData({...formData, founded: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Visual Assets */}
          <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                  <ImageIcon className="w-5 h-5" />
               </div>
               <h3 className="text-[18px] font-black text-slate-900">Branding & Visuals</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
               {/* Logo Upload */}
               <div className="lg:col-span-4">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-4">Agency Icon / Logo</label>
                  <div className="relative group w-32 h-32 mx-auto lg:mx-0">
                    <div className="w-full h-full bg-slate-50 rounded-[32px] border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden transition-all group-hover:border-[#0071e3]/50">
                      <img src={formData.logo} className="w-20 h-20 object-contain rounded-xl" alt="Preview Logo" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                        <button 
                          type="button"
                          onClick={() => simulateAssetUpload('logo')}
                          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-lg transform scale-90 group-hover:scale-100 transition-transform"
                        >
                          <Camera className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-[11px] text-slate-400 font-medium leading-relaxed">Square SVG/PNG. Min 400px.</p>
               </div>

               {/* Screenshot Upload */}
               <div className="lg:col-span-8">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-4">Homepage Screenshot (Search Results)</label>
                  <div className="relative group aspect-[16/10] bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 overflow-hidden transition-all group-hover:border-[#0071e3]/50">
                    <div className="absolute top-0 left-0 w-full h-6 bg-slate-100 border-b border-slate-200 flex items-center px-3 gap-1 z-10">
                      <div className="flex gap-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-300"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-300"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-green-300"></div>
                      </div>
                    </div>
                    <img src={formData.screenshot} className="w-full h-full object-cover pt-6" alt="Preview Screenshot" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center backdrop-blur-[2px]">
                      <button 
                        type="button"
                        onClick={() => simulateAssetUpload('screenshot')}
                        className="bg-white px-6 py-3 rounded-xl font-black text-[13px] text-slate-900 shadow-2xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all"
                      >
                        <Upload className="w-4 h-4" />
                        Upload Capture
                      </button>
                    </div>
                  </div>
                  <p className="mt-4 text-[11px] text-slate-400 font-medium">Desktop view screenshot used for the discovery grid cards.</p>
               </div>
            </div>
          </div>

          {/* Section 3: Technical Categorization */}
          <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                  <Zap className="w-5 h-5" />
               </div>
               <h3 className="text-[18px] font-black text-slate-900">Capabilities & Taxonomy</h3>
            </div>

            <div className="space-y-8">
               <div>
                  <div className="flex items-center justify-between mb-4">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block">Technical Use Cases</label>
                    {!showUseCaseInput ? (
                      <button 
                        type="button" 
                        onClick={() => setShowUseCaseInput(true)}
                        className="text-[11px] font-black text-[#0071e3] hover:underline flex items-center gap-1 uppercase tracking-widest"
                      >
                        <Plus className="w-3 h-3" /> Add Category
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <input 
                          type="text" 
                          autoFocus
                          placeholder="Category Name"
                          className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold outline-none"
                          value={newUseCaseName}
                          onChange={(e) => setNewUseCaseName(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addNewUseCase())}
                        />
                        <button type="button" onClick={addNewUseCase} className="text-green-500"><CheckCircle2 className="w-4 h-4" /></button>
                        <button type="button" onClick={() => setShowUseCaseInput(false)} className="text-slate-400"><X className="w-4 h-4" /></button>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                     {availableUseCases.map(uc => (
                       <button 
                         key={uc.id}
                         type="button"
                         onClick={() => toggleSelection(formData.useCases || [], uc.name, 'useCases')}
                         className={`px-4 py-2 rounded-full text-[12px] font-bold transition-all border ${
                           formData.useCases?.includes(uc.name) 
                             ? 'bg-[#0071e3] border-[#0071e3] text-white shadow-md' 
                             : 'bg-white border-slate-200 text-slate-600 hover:border-[#0071e3]'
                         }`}
                       >
                         {uc.name}
                       </button>
                     ))}
                  </div>
               </div>

               <div>
                  <div className="flex items-center justify-between mb-4">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block">Industry Verticals</label>
                    {!showIndustryInput ? (
                      <button 
                        type="button" 
                        onClick={() => setShowIndustryInput(true)}
                        className="text-[11px] font-black text-[#0071e3] hover:underline flex items-center gap-1 uppercase tracking-widest"
                      >
                        <Plus className="w-3 h-3" /> Add Sector
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <input 
                          type="text" 
                          autoFocus
                          placeholder="Sector Name"
                          className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold outline-none"
                          value={newIndustryName}
                          onChange={(e) => setNewIndustryName(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addNewIndustry())}
                        />
                        <button type="button" onClick={addNewIndustry} className="text-green-500"><CheckCircle2 className="w-4 h-4" /></button>
                        <button type="button" onClick={() => setShowIndustryInput(false)} className="text-slate-400"><X className="w-4 h-4" /></button>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                     {availableIndustries.map(ind => (
                       <button 
                         key={ind.id}
                         type="button"
                         onClick={() => toggleSelection(formData.industries || [], ind.name, 'industries')}
                         className={`px-4 py-2 rounded-full text-[12px] font-bold transition-all border ${
                           formData.industries?.includes(ind.name) 
                             ? 'bg-[#0071e3] border-[#0071e3] text-white shadow-md' 
                             : 'bg-white border-slate-200 text-slate-600 hover:border-[#0071e3]'
                         }`}
                       >
                         {ind.name}
                       </button>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Section 4: Detailed Content */}
          <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                  <FileText className="w-5 h-5" />
               </div>
               <h3 className="text-[18px] font-black text-slate-900">Descriptions & SEO</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block px-1">Teaser Description (Grid View)</label>
                <textarea 
                  required
                  rows={2} 
                  className="w-full px-5 py-4 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-medium leading-relaxed outline-none transition-all resize-none"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="Short 2-sentence agency summary..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block px-1">Full Agency Profile</label>
                <textarea 
                  required
                  rows={6} 
                  className="w-full px-5 py-4 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-medium leading-relaxed outline-none transition-all resize-none"
                  value={formData.fullDescription}
                  onChange={e => setFormData({...formData, fullDescription: e.target.value})}
                  placeholder="Detailed biography, tech stack overview, and market positioning..."
                />
              </div>
            </div>
          </div>

          {/* Section 5: Operational Vitals */}
          <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
             <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                   <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-[18px] font-black text-slate-900">Project Vitals</h3>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                   <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Min Project Size</label>
                   <select 
                     className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all appearance-none"
                     value={formData.minProjectSize}
                     onChange={e => setFormData({...formData, minProjectSize: e.target.value})}
                   >
                     <option>$1,000+</option>
                     <option>$5,000+</option>
                     <option>$10,000+</option>
                     <option>$25,000+</option>
                     <option>$50,000+</option>
                     <option>$100,000+</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Hourly Rate</label>
                   <input 
                     type="text" 
                     className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                     value={formData.hourlyRate}
                     onChange={e => setFormData({...formData, hourlyRate: e.target.value})}
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Employees</label>
                   <select 
                     className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all appearance-none"
                     value={formData.employees}
                     onChange={e => setFormData({...formData, employees: e.target.value})}
                   >
                     <option>1 (Freelance)</option>
                     <option>2 - 9</option>
                     <option>10 - 49</option>
                     <option>50 - 249</option>
                     <option>250 - 999</option>
                     <option>1,000+</option>
                   </select>
                </div>
             </div>

             <div className="mt-10 p-6 bg-blue-50 border border-blue-100 rounded-3xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <ShieldCheck className="w-8 h-8 text-[#0071e3]" />
                   <div>
                      <h4 className="text-[15px] font-black text-slate-900">Force Verification Status</h4>
                      <p className="text-[12px] text-slate-500 font-medium">Bypass manual technical audit for this entry.</p>
                   </div>
                </div>
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, verified: !formData.verified})}
                  className={`w-12 h-6 rounded-full relative transition-all ${formData.verified ? 'bg-[#0071e3]' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.verified ? 'right-1' : 'left-1'}`}></div>
                </button>
             </div>
          </div>

          <div className="flex items-center justify-between pt-8 border-t border-slate-200">
             <button 
               type="button" 
               onClick={onBack}
               className="px-8 py-4 bg-white border border-slate-200 rounded-2xl font-black text-[15px] text-slate-500 hover:bg-slate-50 transition-all"
             >
               Cancel Entry
             </button>
             <button 
               disabled={isSubmitting}
               className="px-12 py-4 bg-[#1d1d1f] hover:bg-black text-white rounded-2xl font-black text-[15px] shadow-2xl shadow-slate-900/20 transition-all active:scale-[0.98] flex items-center gap-2"
             >
               {isSubmitting ? (
                 <>
                   <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                   Synchronizing Node...
                 </>
               ) : (
                 <>
                   Create Provider Node
                   <ChevronRight className="w-5 h-5" />
                 </>
               )}
             </button>
          </div>
        </form>
      ) : (
        /* Spreadsheet Tab */
        <div className="space-y-10 py-10 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-[40px] p-16 text-center group hover:border-[#0071e3] hover:bg-blue-50/10 transition-all cursor-pointer">
             <div className="w-20 h-20 bg-slate-50 rounded-[28px] flex items-center justify-center mx-auto mb-8 text-slate-300 group-hover:bg-[#0071e3] group-hover:text-white transition-all shadow-sm">
                <Upload className="w-10 h-10" />
             </div>
             <h3 className="text-[22px] font-black text-slate-900 tracking-tight mb-2">Drop your spreadsheet here</h3>
             <p className="text-[15px] text-slate-500 font-medium mb-10 max-w-sm mx-auto leading-relaxed">
               Import providers in bulk. Supports .CSV, .XLSX, and .JSON formats. System will auto-map fields.
             </p>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={handleSpreadsheetImport}
                  className="px-10 py-4 bg-[#1d1d1f] hover:bg-black text-white rounded-2xl font-black text-[14px] shadow-xl transition-all"
                >
                  Browse Local Files
                </button>
                <button 
                  onClick={downloadCsvTemplate}
                  className="px-10 py-4 bg-white border border-slate-200 text-slate-900 rounded-2xl font-black text-[14px] shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download CSV Template
                </button>
             </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             <div className="bg-white border border-slate-200 rounded-[32px] p-8">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-[#0071e3]">
                      <Info className="w-4 h-4" />
                   </div>
                   <h4 className="text-[16px] font-black text-slate-900">Required Headers</h4>
                </div>
                <div className="space-y-2">
                   {['name', 'website', 'tagline', 'industries', 'use_cases', 'location'].map(h => (
                     <div key={h} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                        <code className="text-[12px] font-black text-[#0071e3]">{h}</code>
                        <span className="text-[11px] font-black text-slate-400 uppercase">String</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#1d1d1f] text-white rounded-[32px] p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-10 blur-[40px] rounded-full"></div>
                <div className="relative z-10">
                   <h4 className="text-[16px] font-black mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-[#0071e3]" />
                      Bulk AI Population
                   </h4>
                   <p className="text-[13px] text-slate-400 font-medium leading-relaxed mb-8">
                     If your sheet is missing full descriptions or SEO metadata, our neural engine will auto-generate high-quality content based on the provider's website.
                   </p>
                   <div className="space-y-4">
                      <div className="flex items-center gap-3">
                         <CheckCircle2 className="w-4 h-4 text-green-500" />
                         <span className="text-[12px] font-bold">Auto-fetch Brand Assets</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <CheckCircle2 className="w-4 h-4 text-green-500" />
                         <span className="text-[12px] font-bold">Content Neutrality Audit</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <CheckCircle2 className="w-4 h-4 text-green-500" />
                         <span className="text-[12px] font-bold">Domain Security Validation</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CmsAddProvider;
