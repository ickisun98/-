
import React, { useState, useMemo } from 'react';
import { CLINIC_DATA, DISTRICTS } from './data';
import { Clinic, FilterConfig } from './types';
import { Search, Phone, MapPin, CheckCircle, XCircle, Info, Activity, ShieldCheck, HeartPulse } from 'lucide-react';

const App: React.FC = () => {
  const [filters, setFilters] = useState<FilterConfig>({
    district: '',
    searchQuery: '',
    needsScreening: false,
    needsGastroscopy: false,
    needsTherapy: false,
  });

  const filteredClinics = useMemo(() => {
    return CLINIC_DATA.filter(clinic => {
      const matchDistrict = !filters.district || clinic.district === filters.district;
      const matchSearch = !filters.searchQuery || 
        clinic.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        clinic.address.toLowerCase().includes(filters.searchQuery.toLowerCase());
      const matchScreening = !filters.needsScreening || clinic.hasScreening;
      const matchGastroscopy = !filters.needsGastroscopy || clinic.gastroscopyType !== '否';
      const matchTherapy = !filters.needsTherapy || clinic.hasTherapy;

      return matchDistrict && matchSearch && matchScreening && matchGastroscopy && matchTherapy;
    });
  }, [filters]);

  const handleFilterChange = (key: keyof FilterConfig, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header Section */}
      <header className="bg-teal-600 text-white py-8 px-4 shadow-lg text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <Activity className="w-64 h-64 absolute -top-10 -left-10" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 flex items-center justify-center gap-3">
            <HeartPulse className="w-10 h-10" />
            臺南市胃癌防治醫療資源
          </h1>
          <p className="text-teal-100 text-lg">提供公費胃癌篩檢、胃鏡檢查與除菌治療院所查詢</p>
        </div>
      </header>

      <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-8">
        {/* Eligibility Info Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-teal-500 transition hover:shadow-md">
            <div className="flex items-center gap-3 mb-3 text-teal-700 font-bold">
              <ShieldCheck className="w-6 h-6" />
              <h3>公費胃癌篩檢</h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              幽門螺桿菌是胃癌主要致病因子。臺南市推動預防計畫，特定對象可享公費篩檢服務。
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-blue-500 transition hover:shadow-md">
            <div className="flex items-center gap-3 mb-3 text-blue-700 font-bold">
              <Activity className="w-6 h-6" />
              <h3>胃鏡檢查</h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              提供「無痛」或「一般」胃鏡。若篩檢陽性或有症狀，專業胃鏡檢查是確保胃部健康的第一線。
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-green-500 transition hover:shadow-md">
            <div className="flex items-center gap-3 mb-3 text-green-700 font-bold">
              <Info className="w-6 h-6" />
              <h3>幽門桿菌治療</h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              確診幽門桿菌後，透過除菌治療可有效降低胃癌發生率。請諮詢專業醫師進行療程。
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <div className="sticky top-4 z-30 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-teal-600 transition-colors" />
              <input
                type="text"
                placeholder="搜尋機構名稱、地址..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                value={filters.searchQuery}
                onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              />
            </div>
            <select
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none bg-white transition-all cursor-pointer"
              value={filters.district}
              onChange={(e) => handleFilterChange('district', e.target.value)}
            >
              <option value="">所有行政區</option>
              {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          
          <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="w-5 h-5 rounded text-teal-600 focus:ring-teal-500"
                checked={filters.needsScreening}
                onChange={(e) => handleFilterChange('needsScreening', e.target.checked)}
              />
              <span className="text-sm font-medium text-gray-700">公費篩檢</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500"
                checked={filters.needsGastroscopy}
                onChange={(e) => handleFilterChange('needsGastroscopy', e.target.checked)}
              />
              <span className="text-sm font-medium text-gray-700">胃鏡檢查</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="w-5 h-5 rounded text-green-600 focus:ring-green-500"
                checked={filters.needsTherapy}
                onChange={(e) => handleFilterChange('needsTherapy', e.target.checked)}
              />
              <span className="text-sm font-medium text-gray-700">除菌治療</span>
            </label>
          </div>
        </div>

        {/* Results List */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-2 mb-4">
            <h2 className="text-gray-500 font-medium">找到 {filteredClinics.length} 間醫療機構</h2>
            { (filters.district || filters.searchQuery || filters.needsScreening || filters.needsGastroscopy || filters.needsTherapy) && (
              <button 
                onClick={() => setFilters({ district: '', searchQuery: '', needsScreening: false, needsGastroscopy: false, needsTherapy: false })}
                className="text-teal-600 text-sm hover:underline"
              >
                清除所有篩選
              </button>
            )}
          </div>

          {filteredClinics.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredClinics.map(clinic => (
                <div key={clinic.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-teal-200 hover:shadow-md transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="inline-block px-2 py-1 rounded bg-teal-50 text-teal-700 text-xs font-bold mb-2">
                        {clinic.district}
                      </span>
                      <h3 className="text-xl font-bold text-gray-800 group-hover:text-teal-700 transition-colors">
                        {clinic.name}
                      </h3>
                    </div>
                    <a href={`tel:${clinic.phone}`} className="p-3 bg-gray-50 text-gray-600 rounded-full hover:bg-teal-50 hover:text-teal-600 transition-colors">
                      <Phone className="w-5 h-5" />
                    </a>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
                      <span>{clinic.address}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-50">
                    <div className="flex flex-col items-center gap-1">
                      {clinic.hasScreening ? <CheckCircle className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-gray-300" />}
                      <span className="text-[10px] text-gray-500 text-center font-medium">公費篩檢</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${clinic.gastroscopyType === '否' ? 'bg-gray-100 text-gray-400' : 'bg-blue-100 text-blue-700'}`}>
                        {clinic.gastroscopyType}
                      </div>
                      <span className="text-[10px] text-gray-500 text-center font-medium">胃鏡檢查</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      {clinic.hasTherapy ? <CheckCircle className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-gray-300" />}
                      <span className="text-[10px] text-gray-500 text-center font-medium">除菌治療</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl shadow-inner">
              <Activity className="w-16 h-16 text-gray-200 mx-auto mb-4" />
              <p className="text-gray-400">找不到符合條件的醫療院所，請嘗試更換關鍵字或重設篩選</p>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-gray-100 py-12 mt-12 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm mb-4">資料來源：115年臺南市執行胃癌防治計畫醫事機構名單</p>
          <div className="flex justify-center gap-8 text-xs text-gray-400">
            <span>早期篩檢</span>
            <span>健康除菌</span>
            <span>守護胃健康</span>
          </div>
          <p className="mt-8 text-xs text-gray-400">© 2025 臺南市胃癌防治資訊整合服務</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
